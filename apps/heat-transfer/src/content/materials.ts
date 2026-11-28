import type { MaterialItem, PracticeItem, LessonTranslation } from '@tutor/core';

export const materials: MaterialItem[] = [
  {
    "id": "ht-m01-material",
    "kind": "material",
    "slug": "ht-m01-material",
    "title": "Mekanisme panas dan neraca energi",
    "estimatedMinutes": 14,
    "tags": [
      "m01"
    ],
    "examHook": {
      "prompt": "Pemanas listrik menerima daya tetap. Apa yang menentukan apakah suhunya masih naik?",
      "targetOutcome": "Pilih model, jelaskan syaratnya, dan periksa hasil pada topik ini."
    },
    "body": "Mulai dari batas sistem. Kalor dapat masuk atau keluar lewat konduksi, konveksi, dan radiasi. Energi juga dapat tersimpan di benda. **Keadaan tunak** berarti energi tersimpan tidak berubah terhadap waktu. Suhu tetap dapat berbeda antarposisi. Kita memakai neraca energi sebelum memilih rumus untuk tiap jalur panas.",
    "keyFormula": {
      "label": "Hubungan utama",
      "latex": "\\frac{dE_{\\mathrm{st}}}{dt}=\\dot E_{\\mathrm{in}}-\\dot E_{\\mathrm{out}}+\\dot E_g",
      "note": "Tentukan arah positif dan batas sistem yang sama pada semua suku. Pisahkan daya dalam W, energi dalam J, dan fluks dalam W/m²."
    },
    "microUnits": [
      {
        "id": "ht-m01-model",
        "title": "Pilih model dari kondisi soal",
        "intuition": "Mulai dari batas sistem. Kalor dapat masuk atau keluar lewat konduksi, konveksi, dan radiasi. Energi juga dapat tersimpan di benda. **Keadaan tunak** berarti energi tersimpan tidak berubah terhadap waktu. Suhu tetap dapat berbeda antarposisi. Kita memakai neraca energi sebelum memilih rumus untuk tiap jalur panas.",
        "formal": "$$\n\\frac{dE_{\\mathrm{st}}}{dt}=\\dot E_{\\mathrm{in}}-\\dot E_{\\mathrm{out}}+\\dot E_g\n$$",
        "validityBounds": "Tentukan arah positif dan batas sistem yang sama pada semua suku. Pisahkan daya dalam W, energi dalam J, dan fluks dalam W/m².",
        "decisionCheck": {
          "id": "ht-m01-decision",
          "prompt": "Pemanas menerima 100 W dan melepas 80 W. Apa keputusan model yang tepat?",
          "options": [
            {
              "id": "o1",
              "label": "Sertakan penyimpanan energi sebesar 20 W.",
              "feedback": "Daya tetap belum berarti tunak. Selisih 20 W menambah energi benda."
            },
            {
              "id": "o2",
              "label": "Anggap tunak karena dayanya tetap.",
              "feedback": "Periksa syarat model: Tentukan arah positif dan batas sistem yang sama pada semua suku. Pisahkan daya dalam W, energi dalam J, dan fluks dalam W/m².",
              "misconceptionTag": "ht-m01-assumption-1"
            },
            {
              "id": "o3",
              "label": "Tetapkan semua suhu sama.",
              "feedback": "Periksa syarat model: Tentukan arah positif dan batas sistem yang sama pada semua suku. Pisahkan daya dalam W, energi dalam J, dan fluks dalam W/m².",
              "misconceptionTag": "ht-m01-assumption-2"
            }
          ],
          "correctOptionId": "o1",
          "hint": "Tentukan arah positif dan batas sistem yang sama pada semua suku. Pisahkan daya dalam W, energi dalam J, dan fluks dalam W/m².",
          "explanation": "Daya tetap belum berarti tunak. Selisih 20 W menambah energi benda."
        }
      },
      {
        "id": "ht-m01-limits",
        "title": "Pilih hukum untuk tiap jalur panas",
        "intuition": "Konduksi mengikuti $q_x=-kA\\,dT/dx$. Konveksi memakai $q=hA(T_s-T_\\infty)$. Untuk permukaan kecil opak abu-abu dalam lingkungan besar isotermal, $q_{rad}=\\varepsilon\\sigma A(T_s^4-T_{sur}^4)$. Gunakan kelvin pada pangkat empat. Ketiga jalur boleh bekerja bersamaan.",
        "formal": "Untuk contoh ini, $dE_{st}/dt=100-80=20\\,\\mathrm W$. Jika benda seragam dengan $mc_p=400\\,\\mathrm{J/K}$, maka $dT/dt=20/400=0.05\\,\\mathrm{K/s}$. Nilai ini berlaku saat rugi panas masih 80 W.",
        "validityBounds": "Tentukan arah positif dan batas sistem yang sama pada semua suku. Pisahkan daya dalam W, energi dalam J, dan fluks dalam W/m²."
      }
    ],
    "derivations": [
      {
        "id": "ht-m01-flow",
        "title": "Urutan kerja dan pemeriksaan",
        "content": "1. Tandai sistem dan besaran yang dicari.\n2. Catat data beserta satuan dan asalnya.\n3. Pilih model serta uji syaratnya.\n4. Tulis hubungan simbolik sebelum substitusi.\n5. Periksa dimensi, arah, dan batas hasil.\n\nRumus dan syarat model mengikuti [MS3103_PindahPanasMassa-01-2024.pdf](https://drive.google.com/file/d/1mSlCMrvIbX9KFtY8jUklDWO2EHq75Brr/view)."
      }
    ],
    "checkpoints": [
      "Saya dapat membedakan daya, fluks, dan energi tersimpan.",
      "Saya dapat menjelaskan alasan memilih model tanpa langsung memasukkan angka."
    ],
    "simulation": {
      "id": "ht-m01-diagram",
      "type": "heat-transfer-diagram",
      "title": "Skema konsep",
      "caption": "Skema konsep tanpa skala. Angka pada contoh belajar bukan data ujian.",
      "playback": false,
      "params": [],
      "data": {
        "model": "conduction",
        "sourceTopic": 1,
        "synthetic": 1
      }
    }
  },
  {
    "id": "ht-m02-material",
    "kind": "material",
    "slug": "ht-m02-material",
    "title": "Persamaan konduksi dan syarat batas",
    "estimatedMinutes": 14,
    "tags": [
      "m02"
    ],
    "examHook": {
      "prompt": "Bola membangkitkan kalor di seluruh volumenya. Mengapa profil suhunya tidak linear?",
      "targetOutcome": "Pilih model, jelaskan syaratnya, dan periksa hasil pada topik ini."
    },
    "body": "Konduksi menghubungkan gradien suhu dengan fluks panas. **Konduktivitas** $k$ menunjukkan kemampuan bahan menghantar kalor. **Difusivitas** $\\alpha=k/(\\rho c_p)$ membandingkan kemampuan menghantar dengan kemampuan menyimpan energi. Neraca pada elemen kecil menghasilkan persamaan suhu. Hapus suku hanya setelah kamu menyatakan alasannya.",
    "keyFormula": {
      "label": "Hubungan utama",
      "latex": "\\nabla\\!\\cdot(k\\nabla T)+\\dot q_v=\\rho c_p\\frac{\\partial T}{\\partial t}",
      "note": "Bentuk $k\\nabla^2T$ hanya berlaku untuk k yang tidak berubah terhadap posisi. Koordinat bola atau silinder mengubah bentuk turunan ruang."
    },
    "microUnits": [
      {
        "id": "ht-m02-model",
        "title": "Pilih model dari kondisi soal",
        "intuition": "Konduksi menghubungkan gradien suhu dengan fluks panas. **Konduktivitas** $k$ menunjukkan kemampuan bahan menghantar kalor. **Difusivitas** $\\alpha=k/(\\rho c_p)$ membandingkan kemampuan menghantar dengan kemampuan menyimpan energi. Neraca pada elemen kecil menghasilkan persamaan suhu. Hapus suku hanya setelah kamu menyatakan alasannya.",
        "formal": "$$\n\\nabla\\!\\cdot(k\\nabla T)+\\dot q_v=\\rho c_p\\frac{\\partial T}{\\partial t}\n$$",
        "validityBounds": "Bentuk $k\\nabla^2T$ hanya berlaku untuk k yang tidak berubah terhadap posisi. Koordinat bola atau silinder mengubah bentuk turunan ruang.",
        "decisionCheck": {
          "id": "ht-m02-decision",
          "prompt": "Bola tunak membangkitkan kalor seragam. Suku mana yang boleh kita hapus?",
          "options": [
            {
              "id": "o1",
              "label": "Turunan suhu terhadap waktu.",
              "feedback": "Tunak menghilangkan perubahan waktu. Pembangkitan dan gradien ruang tetap menentukan suhu."
            },
            {
              "id": "o2",
              "label": "Pembangkitan kalor.",
              "feedback": "Periksa syarat model: Bentuk $k\\nabla^2T$ hanya berlaku untuk k yang tidak berubah terhadap posisi. Koordinat bola atau silinder mengubah bentuk turunan ruang.",
              "misconceptionTag": "ht-m02-assumption-1"
            },
            {
              "id": "o3",
              "label": "Semua turunan suhu.",
              "feedback": "Periksa syarat model: Bentuk $k\\nabla^2T$ hanya berlaku untuk k yang tidak berubah terhadap posisi. Koordinat bola atau silinder mengubah bentuk turunan ruang.",
              "misconceptionTag": "ht-m02-assumption-2"
            }
          ],
          "correctOptionId": "o1",
          "hint": "Bentuk $k\\nabla^2T$ hanya berlaku untuk k yang tidak berubah terhadap posisi. Koordinat bola atau silinder mengubah bentuk turunan ruang.",
          "explanation": "Tunak menghilangkan perubahan waktu. Pembangkitan dan gradien ruang tetap menentukan suhu."
        }
      },
      {
        "id": "ht-m02-limits",
        "title": "Tentukan syarat yang menutup persoalan",
        "intuition": "Suhu tetap memberi $T=T_s$. Fluks tetap memberi $-k\\partial T/\\partial n=q_s^{\\prime\\prime}$. Konveksi memberi $-k\\partial T/\\partial n=h(T_s-T_\\infty)$. Pada bidang simetri, gradien normal nol. Soal tak tunak juga memerlukan suhu awal.",
        "formal": "Untuk bola dengan k tetap, integrasi neraca memberi $T(r)=T_s+\\dot q_v(R^2-r^2)/(6k)$. Dengan $R=0.05\\,\\mathrm m$, $\\dot q_v=10^5\\,\\mathrm{W/m^3}$, dan $k=10\\,\\mathrm{W/(mK)}$, pusat 4.17 K lebih panas dari permukaan. Angka ini contoh belajar.",
        "validityBounds": "Bentuk $k\\nabla^2T$ hanya berlaku untuk k yang tidak berubah terhadap posisi. Koordinat bola atau silinder mengubah bentuk turunan ruang."
      }
    ],
    "derivations": [
      {
        "id": "ht-m02-flow",
        "title": "Urutan kerja dan pemeriksaan",
        "content": "1. Tandai sistem dan besaran yang dicari.\n2. Catat data beserta satuan dan asalnya.\n3. Pilih model serta uji syaratnya.\n4. Tulis hubungan simbolik sebelum substitusi.\n5. Periksa dimensi, arah, dan batas hasil.\n\nRumus dan syarat model mengikuti [MS3103_PindahPanasMassa-02-2024.pdf](https://drive.google.com/file/d/1iZwq7F3BhSnLhFCKE_Gm7meH3uBhe9pk/view)."
      }
    ],
    "checkpoints": [
      "Saya dapat memilih koordinat, syarat batas, dan syarat awal.",
      "Saya dapat menjelaskan alasan memilih model tanpa langsung memasukkan angka."
    ],
    "simulation": {
      "id": "ht-m02-diagram",
      "type": "heat-transfer-diagram",
      "title": "Skema konsep",
      "caption": "Skema konsep tanpa skala. Angka pada contoh belajar bukan data ujian.",
      "playback": false,
      "params": [],
      "data": {
        "model": "sphere3d",
        "sourceTopic": 2,
        "synthetic": 1
      }
    }
  },
  {
    "id": "ht-m03-material",
    "kind": "material",
    "slug": "ht-m03-material",
    "title": "Konduksi tunak dan tahanan panas",
    "estimatedMinutes": 14,
    "tags": [
      "m03"
    ],
    "examHook": {
      "prompt": "Kalor melewati beberapa lapisan dan dua permukaan berkonveksi. Luas mana yang masuk tiap tahanan?",
      "targetOutcome": "Pilih model, jelaskan syaratnya, dan periksa hasil pada topik ini."
    },
    "body": "Pada konduksi tunak tanpa pembangkitan, laju kalor sama sepanjang jalur seri. Setiap lapisan menambah beda suhu sebesar $qR$. **Tahanan panas** menghubungkan beda suhu dengan laju kalor. Kita pilih bentuk tahanan dari geometri, lalu tambahkan tahanan konveksi dan kontak jika model memerlukannya.",
    "keyFormula": {
      "label": "Hubungan utama",
      "latex": "q=\\frac{T_{\\infty,1}-T_{\\infty,2}}{\\sum R},\\qquad R_{\\mathrm{wall}}=\\frac{L}{kA},\\quad R_{\\mathrm{cyl}}=\\frac{\\ln(r_o/r_i)}{2\\pi kL}",
      "note": "Jalur seri memiliki laju kalor sama. Jalur paralel memiliki beda suhu sama. Rumus tahanan sederhana tidak langsung mencakup pembangkitan internal."
    },
    "microUnits": [
      {
        "id": "ht-m03-model",
        "title": "Pilih model dari kondisi soal",
        "intuition": "Pada konduksi tunak tanpa pembangkitan, laju kalor sama sepanjang jalur seri. Setiap lapisan menambah beda suhu sebesar $qR$. **Tahanan panas** menghubungkan beda suhu dengan laju kalor. Kita pilih bentuk tahanan dari geometri, lalu tambahkan tahanan konveksi dan kontak jika model memerlukannya.",
        "formal": "$$\nq=\\frac{T_{\\infty,1}-T_{\\infty,2}}{\\sum R},\\qquad R_{\\mathrm{wall}}=\\frac{L}{kA},\\quad R_{\\mathrm{cyl}}=\\frac{\\ln(r_o/r_i)}{2\\pi kL}\n$$",
        "validityBounds": "Jalur seri memiliki laju kalor sama. Jalur paralel memiliki beda suhu sama. Rumus tahanan sederhana tidak langsung mencakup pembangkitan internal.",
        "decisionCheck": {
          "id": "ht-m03-decision",
          "prompt": "Silinder tunak tanpa pembangkitan memiliki radius luar dua kali radius dalam. Bagaimana fluks luarnya?",
          "options": [
            {
              "id": "o1",
              "label": "Setengah fluks dalam karena luasnya dua kali.",
              "feedback": "Fluks membagi laju kalor dengan luas. Luas silinder sebanding dengan radius."
            },
            {
              "id": "o2",
              "label": "Sama karena q tetap.",
              "feedback": "Periksa syarat model: Jalur seri memiliki laju kalor sama. Jalur paralel memiliki beda suhu sama. Rumus tahanan sederhana tidak langsung mencakup pembangkitan internal.",
              "misconceptionTag": "ht-m03-assumption-1"
            },
            {
              "id": "o3",
              "label": "Dua kali fluks dalam.",
              "feedback": "Periksa syarat model: Jalur seri memiliki laju kalor sama. Jalur paralel memiliki beda suhu sama. Rumus tahanan sederhana tidak langsung mencakup pembangkitan internal.",
              "misconceptionTag": "ht-m03-assumption-2"
            }
          ],
          "correctOptionId": "o1",
          "hint": "Jalur seri memiliki laju kalor sama. Jalur paralel memiliki beda suhu sama. Rumus tahanan sederhana tidak langsung mencakup pembangkitan internal.",
          "explanation": "Fluks membagi laju kalor dengan luas. Luas silinder sebanding dengan radius."
        }
      },
      {
        "id": "ht-m03-limits",
        "title": "Bedakan laju kalor dan fluks",
        "intuition": "Pada silinder, luas $2\\pi rL$ berubah terhadap radius. Jadi, q tetap tetapi $q^{\\prime\\prime}=q/(2\\pi rL)$ berubah. Pada bola, $R=(1/r_i-1/r_o)/(4\\pi k)$. Dengan pembangkitan, pakai neraca lokal untuk mengetahui perubahan q terhadap posisi.",
        "formal": "Dinding contoh memiliki $L=0.1\\,\\mathrm m$, $k=0.5\\,\\mathrm{W/(mK)}$, $A=2\\,\\mathrm{m^2}$, dan beda suhu 30 K. Tahanannya $0.1/(0.5\\times2)=0.1\\,\\mathrm{K/W}$. Jadi $q=300\\,\\mathrm W$ dan $q^{\\prime\\prime}=150\\,\\mathrm{W/m^2}$.",
        "validityBounds": "Jalur seri memiliki laju kalor sama. Jalur paralel memiliki beda suhu sama. Rumus tahanan sederhana tidak langsung mencakup pembangkitan internal."
      }
    ],
    "derivations": [
      {
        "id": "ht-m03-flow",
        "title": "Urutan kerja dan pemeriksaan",
        "content": "1. Tandai sistem dan besaran yang dicari.\n2. Catat data beserta satuan dan asalnya.\n3. Pilih model serta uji syaratnya.\n4. Tulis hubungan simbolik sebelum substitusi.\n5. Periksa dimensi, arah, dan batas hasil.\n\nRumus dan syarat model mengikuti [MS3103_PindahPanasMassa-03-2024.pdf](https://drive.google.com/file/d/1x9U7vk7bppXVYTHDQwgng8oFso4-jcFk/view)."
      }
    ],
    "checkpoints": [
      "Saya dapat memilih luas dan geometri untuk setiap tahanan.",
      "Saya dapat menjelaskan alasan memilih model tanpa langsung memasukkan angka."
    ],
    "simulation": {
      "id": "ht-m03-diagram",
      "type": "heat-transfer-diagram",
      "title": "Skema konsep",
      "caption": "Skema konsep tanpa skala. Angka pada contoh belajar bukan data ujian.",
      "playback": false,
      "params": [],
      "data": {
        "model": "conduction",
        "sourceTopic": 3,
        "synthetic": 1
      }
    }
  },
  {
    "id": "ht-m04-material",
    "kind": "material",
    "slug": "ht-m04-material",
    "title": "Insulasi kritis dan sirip",
    "estimatedMinutes": 14,
    "tags": [
      "m04"
    ],
    "examHook": {
      "prompt": "Mengapa penambahan plastik dapat menurunkan suhu kawat berdaya tetap?",
      "targetOutcome": "Pilih model, jelaskan syaratnya, dan periksa hasil pada topik ini."
    },
    "body": "Insulasi silinder menaikkan tahanan konduksi sekaligus memperbesar luas konveksi. Di bawah **radius kritis**, penurunan tahanan konveksi lebih besar. Untuk sumber berdaya tetap, tahanan total yang turun menurunkan suhu sumber. Untuk suhu sumber tetap, tahanan yang turun menaikkan laju kalor. Periksa besaran yang tetap sebelum menilai hasil.",
    "keyFormula": {
      "label": "Hubungan utama",
      "latex": "r_{\\mathrm{cr,cyl}}=\\frac{k}{h},\\qquad r_{\\mathrm{cr,sph}}=\\frac{2k}{h}",
      "note": "Hasil ini memakai k dan h tetap serta konveksi di permukaan luar. Radius kritis bukan tebal insulasi."
    },
    "microUnits": [
      {
        "id": "ht-m04-model",
        "title": "Pilih model dari kondisi soal",
        "intuition": "Insulasi silinder menaikkan tahanan konduksi sekaligus memperbesar luas konveksi. Di bawah **radius kritis**, penurunan tahanan konveksi lebih besar. Untuk sumber berdaya tetap, tahanan total yang turun menurunkan suhu sumber. Untuk suhu sumber tetap, tahanan yang turun menaikkan laju kalor. Periksa besaran yang tetap sebelum menilai hasil.",
        "formal": "$$\nr_{\\mathrm{cr,cyl}}=\\frac{k}{h},\\qquad r_{\\mathrm{cr,sph}}=\\frac{2k}{h}\n$$",
        "validityBounds": "Hasil ini memakai k dan h tetap serta konveksi di permukaan luar. Radius kritis bukan tebal insulasi.",
        "decisionCheck": {
          "id": "ht-m04-decision",
          "prompt": "Kawat berdaya tetap mendapat insulasi tambahan di bawah radius kritis. Apa yang berubah?",
          "options": [
            {
              "id": "o1",
              "label": "Suhu kawat turun, sedangkan daya kalor tunak tetap.",
              "feedback": "Neraca menetapkan q sama dengan daya listrik. Perubahan tahanan mengubah beda suhu yang diperlukan."
            },
            {
              "id": "o2",
              "label": "Daya kalor tunak harus naik.",
              "feedback": "Periksa syarat model: Hasil ini memakai k dan h tetap serta konveksi di permukaan luar. Radius kritis bukan tebal insulasi.",
              "misconceptionTag": "ht-m04-assumption-1"
            },
            {
              "id": "o3",
              "label": "Suhu kawat selalu naik.",
              "feedback": "Periksa syarat model: Hasil ini memakai k dan h tetap serta konveksi di permukaan luar. Radius kritis bukan tebal insulasi.",
              "misconceptionTag": "ht-m04-assumption-2"
            }
          ],
          "correctOptionId": "o1",
          "hint": "Hasil ini memakai k dan h tetap serta konveksi di permukaan luar. Radius kritis bukan tebal insulasi.",
          "explanation": "Neraca menetapkan q sama dengan daya listrik. Perubahan tahanan mengubah beda suhu yang diperlukan."
        }
      },
      {
        "id": "ht-m04-limits",
        "title": "Sirip menambah luas yang bersuhu tidak seragam",
        "intuition": "Sirip menerima kalor dari pangkal lalu melepasnya sepanjang permukaan. Untuk penampang tetap, $m=\\sqrt{hP/(kA_c)}$. Ujung adiabatik memberi $q_f=\\sqrt{hPkA_c}\\,(T_b-T_\\infty)\\tanh(mL)$. Efisiensi membandingkan kalor nyata dengan kalor jika seluruh sirip bersuhu pangkal.",
        "formal": "Dengan $k=0.15\\,\\mathrm{W/(mK)}$ dan $h=24\\,\\mathrm{W/(m^2K)}$, $r_{cr}=6.25\\,\\mathrm{mm}$. Kawat berjari-jari 1 mm mencapai radius itu saat tebal insulasi 5.25 mm. Kita mengurangkan radius awal, bukan memakai 6.25 mm sebagai tebal.",
        "validityBounds": "Hasil ini memakai k dan h tetap serta konveksi di permukaan luar. Radius kritis bukan tebal insulasi."
      }
    ],
    "derivations": [
      {
        "id": "ht-m04-flow",
        "title": "Urutan kerja dan pemeriksaan",
        "content": "1. Tandai sistem dan besaran yang dicari.\n2. Catat data beserta satuan dan asalnya.\n3. Pilih model serta uji syaratnya.\n4. Tulis hubungan simbolik sebelum substitusi.\n5. Periksa dimensi, arah, dan batas hasil.\n\nRumus dan syarat model mengikuti [MS3103_PindahPanasMassa-04-2024.pdf](https://drive.google.com/file/d/16d3073PhC1jmYB1yg-hmPnDdY7aWtiyP/view)."
      }
    ],
    "checkpoints": [
      "Saya membedakan suhu tetap, daya tetap, radius, dan tebal.",
      "Saya dapat menjelaskan alasan memilih model tanpa langsung memasukkan angka."
    ],
    "simulation": {
      "id": "ht-m04-diagram",
      "type": "heat-transfer-diagram",
      "title": "Skema konsep",
      "caption": "Skema konsep tanpa skala. Angka pada contoh belajar bukan data ujian.",
      "playback": false,
      "params": [],
      "data": {
        "model": "wire3d",
        "sourceTopic": 4,
        "synthetic": 1
      }
    }
  },
  {
    "id": "ht-m05-material",
    "kind": "material",
    "slug": "ht-m05-material",
    "title": "Konduksi dua dimensi",
    "estimatedMinutes": 14,
    "tags": [
      "m05"
    ],
    "examHook": {
      "prompt": "Pipa bulat berada dalam selubung persegi. Mengapa tahanan dinding datar saja tidak cukup?",
      "targetOutcome": "Pilih model, jelaskan syaratnya, dan periksa hasil pada topik ini."
    },
    "body": "Kalor dapat menyebar dalam lebih dari satu arah. Jarak dan luas lintasan tidak lagi tetap. **Faktor bentuk** S merangkum pengaruh geometri untuk dua permukaan isotermal. Pilih faktor bentuk yang cocok dengan batas geometri. Jika geometri atau syarat batas tidak cocok, kita dapat memakai neraca pada titik kisi.",
    "keyFormula": {
      "label": "Hubungan utama",
      "latex": "q=kS(T_1-T_2),\\qquad R=\\frac{1}{kS}",
      "note": "S bersatuan meter pada bentuk q=kSΔT. Tabel faktor bentuk memiliki batas rasio geometri dan kondisi permukaan."
    },
    "microUnits": [
      {
        "id": "ht-m05-model",
        "title": "Pilih model dari kondisi soal",
        "intuition": "Kalor dapat menyebar dalam lebih dari satu arah. Jarak dan luas lintasan tidak lagi tetap. **Faktor bentuk** S merangkum pengaruh geometri untuk dua permukaan isotermal. Pilih faktor bentuk yang cocok dengan batas geometri. Jika geometri atau syarat batas tidak cocok, kita dapat memakai neraca pada titik kisi.",
        "formal": "$$\nq=kS(T_1-T_2),\\qquad R=\\frac{1}{kS}\n$$",
        "validityBounds": "S bersatuan meter pada bentuk q=kSΔT. Tabel faktor bentuk memiliki batas rasio geometri dan kondisi permukaan.",
        "decisionCheck": {
          "id": "ht-m05-decision",
          "prompt": "Pada konduksi tunak 2D dengan k tetap dan kisi persegi seragam, suhu empat tetangga titik interior adalah 100, 80, 60, dan 40°C. Tanpa pembangkitan, berapa suhu titik itu?",
          "options": [
            {
              "id": "o1",
              "label": "Ambil rata-rata 70°C jika kisi seragam dan tanpa pembangkitan.",
              "feedback": "Empat konduktansi sama membuat suhu titik sama dengan rata-rata tetangganya. Kondisi batas dapat mengubah bobot."
            },
            {
              "id": "o2",
              "label": "Pilih suhu tertinggi agar neraca aman.",
              "feedback": "Periksa syarat model: S bersatuan meter pada bentuk q=kSΔT. Tabel faktor bentuk memiliki batas rasio geometri dan kondisi permukaan.",
              "misconceptionTag": "ht-m05-assumption-1"
            },
            {
              "id": "o3",
              "label": "Pakai rata-rata ini untuk semua titik batas juga.",
              "feedback": "Periksa syarat model: S bersatuan meter pada bentuk q=kSΔT. Tabel faktor bentuk memiliki batas rasio geometri dan kondisi permukaan.",
              "misconceptionTag": "ht-m05-assumption-2"
            }
          ],
          "correctOptionId": "o1",
          "hint": "S bersatuan meter pada bentuk q=kSΔT. Tabel faktor bentuk memiliki batas rasio geometri dan kondisi permukaan.",
          "explanation": "Empat konduktansi sama membuat suhu titik sama dengan rata-rata tetangganya. Kondisi batas dapat mengubah bobot."
        }
      },
      {
        "id": "ht-m05-limits",
        "title": "Susun neraca pada titik kisi",
        "intuition": "Untuk kisi persegi, k tetap, tanpa pembangkitan, dan keadaan tunak, $T_P=(T_E+T_W+T_N+T_S)/4$. Rumus ini berlaku untuk titik interior. Titik di permukaan konveksi memerlukan suku h dan luas yang tepat. Periksa juga jumlah kalor yang masuk dan keluar seluruh benda.",
        "formal": "Jika $S=2\\,\\mathrm m$, $k=1.5\\,\\mathrm{W/(mK)}$, dan $T_1-T_2=40\\,\\mathrm K$, maka $q=120\\,\\mathrm W$. Tahanannya $1/(1.5\\times2)=0.333\\,\\mathrm{K/W}$. Contoh ini hanya berlaku setelah geometri memenuhi tabel S.",
        "validityBounds": "S bersatuan meter pada bentuk q=kSΔT. Tabel faktor bentuk memiliki batas rasio geometri dan kondisi permukaan."
      }
    ],
    "derivations": [
      {
        "id": "ht-m05-flow",
        "title": "Urutan kerja dan pemeriksaan",
        "content": "1. Tandai sistem dan besaran yang dicari.\n2. Catat data beserta satuan dan asalnya.\n3. Pilih model serta uji syaratnya.\n4. Tulis hubungan simbolik sebelum substitusi.\n5. Periksa dimensi, arah, dan batas hasil.\n\nRumus dan syarat model mengikuti [MS3103_PindahPanasMassa-05-2024.pdf](https://drive.google.com/file/d/1PrWuTVlgRhEeH-7ZWymMKLNeOxDTcmkM/view)."
      }
    ],
    "checkpoints": [
      "Saya memeriksa geometri dan syarat batas sebelum memilih faktor bentuk.",
      "Saya dapat menjelaskan alasan memilih model tanpa langsung memasukkan angka."
    ],
    "simulation": {
      "id": "ht-m05-diagram",
      "type": "heat-transfer-diagram",
      "title": "Skema konsep",
      "caption": "Skema konsep tanpa skala. Angka pada contoh belajar bukan data ujian.",
      "playback": false,
      "params": [],
      "data": {
        "model": "casing3d",
        "sourceTopic": 5,
        "synthetic": 1
      }
    }
  },
  {
    "id": "ht-m06-material",
    "kind": "material",
    "slug": "ht-m06-material",
    "title": "Konduksi tak tunak dan bilangan Biot",
    "estimatedMinutes": 14,
    "tags": [
      "m06"
    ],
    "examHook": {
      "prompt": "Bola tembaga masuk ke udara panas. Bolehkah satu suhu mewakili seluruh bola?",
      "targetOutcome": "Pilih model, jelaskan syaratnya, dan periksa hasil pada topik ini."
    },
    "body": "Suhu benda berubah karena kalor masuk atau keluar belum seimbang. **Model kapasitas terkumpul** memakai satu suhu untuk seluruh benda. Kita membandingkan tahanan konduksi di dalam dengan tahanan konveksi di luar melalui bilangan Biot. Mulai dari pemeriksaan Bi, lalu hitung laju perubahan suhu.",
    "keyFormula": {
      "label": "Hubungan utama",
      "latex": "Bi=\\frac{hL_c}{k},\\quad L_c=\\frac{V}{A_s},\\quad \\frac{T-T_\\infty}{T_i-T_\\infty}=e^{-t/\\tau},\\quad \\tau=\\frac{\\rho Vc_p}{hA_s}",
      "note": "Gunakan pendekatan lumped saat Bi<0.1. Rumus eksponensial ini menganggap sifat, h, dan suhu lingkungan tetap serta tanpa pembangkitan."
    },
    "microUnits": [
      {
        "id": "ht-m06-model",
        "title": "Pilih model dari kondisi soal",
        "intuition": "Suhu benda berubah karena kalor masuk atau keluar belum seimbang. **Model kapasitas terkumpul** memakai satu suhu untuk seluruh benda. Kita membandingkan tahanan konduksi di dalam dengan tahanan konveksi di luar melalui bilangan Biot. Mulai dari pemeriksaan Bi, lalu hitung laju perubahan suhu.",
        "formal": "$$\nBi=\\frac{hL_c}{k},\\quad L_c=\\frac{V}{A_s},\\quad \\frac{T-T_\\infty}{T_i-T_\\infty}=e^{-t/\\tau},\\quad \\tau=\\frac{\\rho Vc_p}{hA_s}\n$$",
        "validityBounds": "Gunakan pendekatan lumped saat Bi<0.1. Rumus eksponensial ini menganggap sifat, h, dan suhu lingkungan tetap serta tanpa pembangkitan.",
        "decisionCheck": {
          "id": "ht-m06-decision",
          "prompt": "Dua benda memiliki suhu awal sama, tetapi Bi=0.01 dan Bi=2. Apa pilihan yang tepat?",
          "options": [
            {
              "id": "o1",
              "label": "Pakai lumped untuk Bi=0.01 dan periksa profil ruang untuk Bi=2.",
              "feedback": "Suhu awal seragam tidak menjamin suhu tetap seragam selama pemanasan."
            },
            {
              "id": "o2",
              "label": "Pakai lumped untuk keduanya karena awalnya seragam.",
              "feedback": "Periksa syarat model: Gunakan pendekatan lumped saat Bi<0.1. Rumus eksponensial ini menganggap sifat, h, dan suhu lingkungan tetap serta tanpa pembangkitan.",
              "misconceptionTag": "ht-m06-assumption-1"
            },
            {
              "id": "o3",
              "label": "Pakai Bi yang lebih kecil sebagai waktu.",
              "feedback": "Periksa syarat model: Gunakan pendekatan lumped saat Bi<0.1. Rumus eksponensial ini menganggap sifat, h, dan suhu lingkungan tetap serta tanpa pembangkitan.",
              "misconceptionTag": "ht-m06-assumption-2"
            }
          ],
          "correctOptionId": "o1",
          "hint": "Gunakan pendekatan lumped saat Bi<0.1. Rumus eksponensial ini menganggap sifat, h, dan suhu lingkungan tetap serta tanpa pembangkitan.",
          "explanation": "Suhu awal seragam tidak menjamin suhu tetap seragam selama pemanasan."
        }
      },
      {
        "id": "ht-m06-limits",
        "title": "Jika suhu berubah terhadap posisi",
        "intuition": "Untuk Bi yang besar, gunakan solusi ruang dan waktu. **Bilangan Fourier** $Fo=\\alpha t/L^2$ mengukur waktu relatif terhadap difusi. Panjang L pada solusi dinding atau bola tidak selalu sama dengan $V/A_s$. Untuk dinding, deret satu suku biasanya dipakai setelah $Fo>0.2$.",
        "formal": "Pada $t=\\tau$, sisa beda suhu adalah $e^{-1}=0.368$ dari awal. Jika $T_i=20^\\circ\\mathrm C$ dan $T_\\infty=100^\\circ\\mathrm C$, suhu menjadi $100+(20-100)(0.368)=70.6^\\circ\\mathrm C$.",
        "validityBounds": "Gunakan pendekatan lumped saat Bi<0.1. Rumus eksponensial ini menganggap sifat, h, dan suhu lingkungan tetap serta tanpa pembangkitan."
      }
    ],
    "derivations": [
      {
        "id": "ht-m06-flow",
        "title": "Urutan kerja dan pemeriksaan",
        "content": "1. Tandai sistem dan besaran yang dicari.\n2. Catat data beserta satuan dan asalnya.\n3. Pilih model serta uji syaratnya.\n4. Tulis hubungan simbolik sebelum substitusi.\n5. Periksa dimensi, arah, dan batas hasil.\n\nRumus dan syarat model mengikuti [MS3103_PindahPanasMassa-06-2024.pdf](https://drive.google.com/file/d/1esQc3T0ogicDwGX8-Rb8GHkr-FK8QrYe/view)."
      }
    ],
    "checkpoints": [
      "Saya memakai panjang yang sesuai untuk Bi dan Fo.",
      "Saya dapat menjelaskan alasan memilih model tanpa langsung memasukkan angka."
    ],
    "simulation": {
      "id": "ht-m06-diagram",
      "type": "heat-transfer-diagram",
      "title": "Skema konsep",
      "caption": "Skema konsep tanpa skala. Angka pada contoh belajar bukan data ujian.",
      "playback": false,
      "params": [],
      "data": {
        "model": "lumped",
        "sourceTopic": 6,
        "synthetic": 1
      }
    }
  },
  {
    "id": "ht-m07-material",
    "kind": "material",
    "slug": "ht-m07-material",
    "title": "Tak tunak banyak arah dan benda semi-tak hingga",
    "estimatedMinutes": 14,
    "tags": [
      "m07"
    ],
    "examHook": {
      "prompt": "Bata memiliki tiga ukuran berbeda. Apakah pendekatan satu suku sah pada ketiga arah?",
      "targetOutcome": "Pilih model, jelaskan syaratnya, dan periksa hasil pada topik ini."
    },
    "body": "Kalor masuk melalui beberapa permukaan bata. Suhu pusat bergantung pada ketiga arah, bukan hanya ukuran terkecil. Pada bentuk balok dengan syarat yang sesuai, kita dapat mengalikan tiga solusi dinding. Periksa Bi dan Fo pada tiap arah. Satu arah yang belum konvergen dapat mengubah hasil pusat dan sudut.",
    "keyFormula": {
      "label": "Hubungan utama",
      "latex": "\\theta(x,y,z,t)=\\theta_x(x,t)\\,\\theta_y(y,t)\\,\\theta_z(z,t)",
      "note": "Hasil kali memerlukan geometri, kondisi awal, dan kondisi batas yang dapat dipisahkan. Gunakan setengah ketebalan untuk solusi dinding simetris."
    },
    "microUnits": [
      {
        "id": "ht-m07-model",
        "title": "Pilih model dari kondisi soal",
        "intuition": "Kalor masuk melalui beberapa permukaan bata. Suhu pusat bergantung pada ketiga arah, bukan hanya ukuran terkecil. Pada bentuk balok dengan syarat yang sesuai, kita dapat mengalikan tiga solusi dinding. Periksa Bi dan Fo pada tiap arah. Satu arah yang belum konvergen dapat mengubah hasil pusat dan sudut.",
        "formal": "$$\n\\theta(x,y,z,t)=\\theta_x(x,t)\\,\\theta_y(y,t)\\,\\theta_z(z,t)\n$$",
        "validityBounds": "Hasil kali memerlukan geometri, kondisi awal, dan kondisi batas yang dapat dipisahkan. Gunakan setengah ketebalan untuk solusi dinding simetris.",
        "decisionCheck": {
          "id": "ht-m07-decision",
          "prompt": "Fo pada tiga arah balok adalah 1.4, 0.50, dan 0.13. Bagaimana memilih deret?",
          "options": [
            {
              "id": "o1",
              "label": "Periksa lebih banyak suku terutama pada arah Fo=0.13.",
              "feedback": "Syarat pendekatan berlaku per arah. Rata-rata Fo tidak menguji kesalahan pada arah terpanjang."
            },
            {
              "id": "o2",
              "label": "Pakai satu suku karena dua Fo sudah besar.",
              "feedback": "Periksa syarat model: Hasil kali memerlukan geometri, kondisi awal, dan kondisi batas yang dapat dipisahkan. Gunakan setengah ketebalan untuk solusi dinding simetris.",
              "misconceptionTag": "ht-m07-assumption-1"
            },
            {
              "id": "o3",
              "label": "Rata-ratakan ketiga Fo dahulu.",
              "feedback": "Periksa syarat model: Hasil kali memerlukan geometri, kondisi awal, dan kondisi batas yang dapat dipisahkan. Gunakan setengah ketebalan untuk solusi dinding simetris.",
              "misconceptionTag": "ht-m07-assumption-2"
            }
          ],
          "correctOptionId": "o1",
          "hint": "Hasil kali memerlukan geometri, kondisi awal, dan kondisi batas yang dapat dipisahkan. Gunakan setengah ketebalan untuk solusi dinding simetris.",
          "explanation": "Syarat pendekatan berlaku per arah. Rata-rata Fo tidak menguji kesalahan pada arah terpanjang."
        }
      },
      {
        "id": "ht-m07-limits",
        "title": "Kapan benda dapat dianggap semi-tak hingga?",
        "intuition": "Jika perubahan suhu belum mencapai batas jauh, gunakan solusi semi-tak hingga. Untuk suhu permukaan tetap, $(T-T_s)/(T_i-T_s)=\\operatorname{erf}[x/(2\\sqrt{\\alpha t})]$. Kedalaman yang terpengaruh bertambah sebanding dengan $\\sqrt{\\alpha t}$. Skema beda hingga eksplisit juga perlu batas langkah waktu agar stabil.",
        "formal": "Jika ketiga solusi ternormalisasi di pusat bernilai 0.8, 0.9, dan 0.95, hasil balok adalah $0.8\\times0.9\\times0.95=0.684$. Gunakan hasil ini dalam $T=T_\\infty+\\theta(T_i-T_\\infty)$.",
        "validityBounds": "Hasil kali memerlukan geometri, kondisi awal, dan kondisi batas yang dapat dipisahkan. Gunakan setengah ketebalan untuk solusi dinding simetris."
      }
    ],
    "derivations": [
      {
        "id": "ht-m07-flow",
        "title": "Urutan kerja dan pemeriksaan",
        "content": "1. Tandai sistem dan besaran yang dicari.\n2. Catat data beserta satuan dan asalnya.\n3. Pilih model serta uji syaratnya.\n4. Tulis hubungan simbolik sebelum substitusi.\n5. Periksa dimensi, arah, dan batas hasil.\n\nRumus dan syarat model mengikuti [MS3103_PindahPanasMassa-07-2024.pdf](https://drive.google.com/file/d/16agiIpAdZsT3_bb4DBVFbcUzCi4Fc4uw/view)."
      }
    ],
    "checkpoints": [
      "Saya memeriksa konvergensi dan batas jauh sebelum memakai pendekatan.",
      "Saya dapat menjelaskan alasan memilih model tanpa langsung memasukkan angka."
    ],
    "simulation": {
      "id": "ht-m07-diagram",
      "type": "heat-transfer-diagram",
      "title": "Skema konsep",
      "caption": "Skema konsep tanpa skala. Angka pada contoh belajar bukan data ujian.",
      "playback": false,
      "params": [],
      "data": {
        "model": "solid3d",
        "sourceTopic": 7,
        "synthetic": 1
      }
    }
  },
  {
    "id": "ht-m08-material",
    "kind": "material",
    "slug": "ht-m08-material",
    "title": "Dasar konveksi dan lapisan batas",
    "estimatedMinutes": 14,
    "tags": [
      "m08"
    ],
    "examHook": {
      "prompt": "Pelat baru mulai dipanaskan setelah beberapa sentimeter. Apakah lapisan termalnya mulai di tepi depan?",
      "targetOutcome": "Pilih model, jelaskan syaratnya, dan periksa hasil pada topik ini."
    },
    "body": "Kecepatan fluida berubah dekat dinding karena kondisi tanpa slip. Suhu fluida berubah dekat bagian permukaan yang memiliki beda suhu. **Lapisan batas kecepatan** dan **lapisan batas termal** dapat mulai di tempat berbeda. Koefisien h merangkum gradien suhu fluida tepat di permukaan, bukan sifat bahan tunggal.",
    "keyFormula": {
      "label": "Hubungan utama",
      "latex": "Nu_L=\\frac{hL}{k_f},\\qquad Re_L=\\frac{u_\\infty L}{\\nu},\\qquad Pr=\\frac{\\nu}{\\alpha}",
      "note": "Gunakan konduktivitas fluida pada Nu. Panjang acuan dan suhu evaluasi sifat harus mengikuti korelasi."
    },
    "microUnits": [
      {
        "id": "ht-m08-model",
        "title": "Pilih model dari kondisi soal",
        "intuition": "Kecepatan fluida berubah dekat dinding karena kondisi tanpa slip. Suhu fluida berubah dekat bagian permukaan yang memiliki beda suhu. **Lapisan batas kecepatan** dan **lapisan batas termal** dapat mulai di tempat berbeda. Koefisien h merangkum gradien suhu fluida tepat di permukaan, bukan sifat bahan tunggal.",
        "formal": "$$\nNu_L=\\frac{hL}{k_f},\\qquad Re_L=\\frac{u_\\infty L}{\\nu},\\qquad Pr=\\frac{\\nu}{\\alpha}\n$$",
        "validityBounds": "Gunakan konduktivitas fluida pada Nu. Panjang acuan dan suhu evaluasi sifat harus mengikuti korelasi.",
        "decisionCheck": {
          "id": "ht-m08-decision",
          "prompt": "Bagian awal pelat tidak dipanaskan. Pada bagian mana lapisan termal mulai tumbuh?",
          "options": [
            {
              "id": "o1",
              "label": "Di awal bagian yang memiliki beda suhu.",
              "feedback": "Lapisan termal memerlukan beda suhu. Kontak dengan dinding saja membentuk lapisan kecepatan."
            },
            {
              "id": "o2",
              "label": "Selalu tepat di tepi depan.",
              "feedback": "Periksa syarat model: Gunakan konduktivitas fluida pada Nu. Panjang acuan dan suhu evaluasi sifat harus mengikuti korelasi.",
              "misconceptionTag": "ht-m08-assumption-1"
            },
            {
              "id": "o3",
              "label": "Hanya setelah aliran menjadi turbulen.",
              "feedback": "Periksa syarat model: Gunakan konduktivitas fluida pada Nu. Panjang acuan dan suhu evaluasi sifat harus mengikuti korelasi.",
              "misconceptionTag": "ht-m08-assumption-2"
            }
          ],
          "correctOptionId": "o1",
          "hint": "Gunakan konduktivitas fluida pada Nu. Panjang acuan dan suhu evaluasi sifat harus mengikuti korelasi.",
          "explanation": "Lapisan termal memerlukan beda suhu. Kontak dengan dinding saja membentuk lapisan kecepatan."
        }
      },
      {
        "id": "ht-m08-limits",
        "title": "Koefisien lokal berbeda dari rata-rata",
        "intuition": "Untuk lebar pelat tetap, $\\bar h_L=L^{-1}\\int_0^Lh_x\\,dx$. Jangan menyamakan $h_L$ di ujung dengan $\\bar h_L$. Jika $h_x=Cx^{-1/2}$, integrasi memberi $\\bar h_L=2CL^{-1/2}=2h_L$. Hubungan ini mengikuti bentuk korelasi, bukan aturan untuk semua aliran.",
        "formal": "Jika $h_x=10x^{-1/2}$ dalam satuan SI dan $L=1\\,\\mathrm m$, maka $h_L=10$ tetapi $\\bar h_L=20\\,\\mathrm{W/(m^2K)}$. Laju kalor seluruh pelat memakai koefisien rata-rata.",
        "validityBounds": "Gunakan konduktivitas fluida pada Nu. Panjang acuan dan suhu evaluasi sifat harus mengikuti korelasi."
      }
    ],
    "derivations": [
      {
        "id": "ht-m08-flow",
        "title": "Urutan kerja dan pemeriksaan",
        "content": "1. Tandai sistem dan besaran yang dicari.\n2. Catat data beserta satuan dan asalnya.\n3. Pilih model serta uji syaratnya.\n4. Tulis hubungan simbolik sebelum substitusi.\n5. Periksa dimensi, arah, dan batas hasil.\n\nRumus dan syarat model mengikuti [MS3103_PindahPanasMassa-08-2024.pdf](https://drive.google.com/file/d/1E_Q7Q3R6SZaOmqP65UE88bUDfE1TMWS8/view)."
      }
    ],
    "checkpoints": [
      "Saya membedakan nilai lokal, rata-rata, dan suhu acuan sifat.",
      "Saya dapat menjelaskan alasan memilih model tanpa langsung memasukkan angka."
    ],
    "simulation": {
      "id": "ht-m08-diagram",
      "type": "heat-transfer-diagram",
      "title": "Skema konsep",
      "caption": "Skema konsep tanpa skala. Angka pada contoh belajar bukan data ujian.",
      "playback": false,
      "params": [],
      "data": {
        "model": "convection",
        "sourceTopic": 8,
        "synthetic": 1
      }
    }
  },
  {
    "id": "ht-m09-material",
    "kind": "material",
    "slug": "ht-m09-material",
    "title": "Konveksi paksa di luar benda",
    "estimatedMinutes": 14,
    "tags": [
      "m09"
    ],
    "examHook": {
      "prompt": "Udara melewati pelat, silinder, dan bola. Bolehkah kita memakai satu korelasi untuk semuanya?",
      "targetOutcome": "Pilih model, jelaskan syaratnya, dan periksa hasil pada topik ini."
    },
    "body": "Pompa atau kipas menggerakkan aliran. Bentuk benda menentukan lapisan batas, separasi, dan luas perpindahan panas. Mulai dengan geometri dan arah aliran. Hitung Re, pilih rentang aliran, lalu cari Nu. Setelah itu, ubah Nu menjadi h dan hubungkan h dengan neraca energi.",
    "keyFormula": {
      "label": "Hubungan utama",
      "latex": "\\overline{Nu}_L=0.664Re_L^{1/2}Pr^{1/3},\\qquad \\bar h_L=\\frac{\\overline{Nu}_Lk_f}{L}",
      "note": "Contoh korelasi ini untuk pelat isotermal dengan aliran laminar dari tepi depan, lazimnya ReL<5×10⁵ dan Pr≥0.6. Jangan memakainya untuk bola atau pipa silang."
    },
    "microUnits": [
      {
        "id": "ht-m09-model",
        "title": "Pilih model dari kondisi soal",
        "intuition": "Pompa atau kipas menggerakkan aliran. Bentuk benda menentukan lapisan batas, separasi, dan luas perpindahan panas. Mulai dengan geometri dan arah aliran. Hitung Re, pilih rentang aliran, lalu cari Nu. Setelah itu, ubah Nu menjadi h dan hubungkan h dengan neraca energi.",
        "formal": "$$\n\\overline{Nu}_L=0.664Re_L^{1/2}Pr^{1/3},\\qquad \\bar h_L=\\frac{\\overline{Nu}_Lk_f}{L}\n$$",
        "validityBounds": "Contoh korelasi ini untuk pelat isotermal dengan aliran laminar dari tepi depan, lazimnya ReL<5×10⁵ dan Pr≥0.6. Jangan memakainya untuk bola atau pipa silang.",
        "decisionCheck": {
          "id": "ht-m09-decision",
          "prompt": "Re pelat melebihi rentang korelasi laminar. Apa langkah berikutnya?",
          "options": [
            {
              "id": "o1",
              "label": "Pilih korelasi transisi atau turbulen yang sesuai.",
              "feedback": "Korelasi hanya berlaku pada rentang yang diuji. Menulis angka di luar rentang tidak menjadikannya prediksi yang sah."
            },
            {
              "id": "o2",
              "label": "Tetap gunakan rumus laminar karena lebih pendek.",
              "feedback": "Periksa syarat model: Contoh korelasi ini untuk pelat isotermal dengan aliran laminar dari tepi depan, lazimnya ReL<5×10⁵ dan Pr≥0.6. Jangan memakainya untuk bola atau pipa silang.",
              "misconceptionTag": "ht-m09-assumption-1"
            },
            {
              "id": "o3",
              "label": "Hapus pengaruh kecepatan.",
              "feedback": "Periksa syarat model: Contoh korelasi ini untuk pelat isotermal dengan aliran laminar dari tepi depan, lazimnya ReL<5×10⁵ dan Pr≥0.6. Jangan memakainya untuk bola atau pipa silang.",
              "misconceptionTag": "ht-m09-assumption-2"
            }
          ],
          "correctOptionId": "o1",
          "hint": "Contoh korelasi ini untuk pelat isotermal dengan aliran laminar dari tepi depan, lazimnya ReL<5×10⁵ dan Pr≥0.6. Jangan memakainya untuk bola atau pipa silang.",
          "explanation": "Korelasi hanya berlaku pada rentang yang diuji. Menulis angka di luar rentang tidak menjadikannya prediksi yang sah."
        }
      },
      {
        "id": "ht-m09-limits",
        "title": "Sesuaikan sifat dengan korelasi",
        "intuition": "Banyak korelasi pelat memakai suhu film $(T_s+T_\\infty)/2$. Korelasi lain meminta sifat curah serta koreksi viskositas permukaan. Pada susunan pipa, kecepatan maksimum di celah dapat lebih besar dari kecepatan datang. Baca definisi sebelum memasukkan angka.",
        "formal": "Untuk pelat laminar contoh dengan $Re_L=10^4$, $Pr=1$, $k_f=0.03\\,\\mathrm{W/(mK)}$, dan $L=0.2\\,\\mathrm m$, $\\bar{Nu}_L=66.4$ dan $\\bar h=9.96\\,\\mathrm{W/(m^2K)}$.",
        "validityBounds": "Contoh korelasi ini untuk pelat isotermal dengan aliran laminar dari tepi depan, lazimnya ReL<5×10⁵ dan Pr≥0.6. Jangan memakainya untuk bola atau pipa silang."
      }
    ],
    "derivations": [
      {
        "id": "ht-m09-flow",
        "title": "Urutan kerja dan pemeriksaan",
        "content": "1. Tandai sistem dan besaran yang dicari.\n2. Catat data beserta satuan dan asalnya.\n3. Pilih model serta uji syaratnya.\n4. Tulis hubungan simbolik sebelum substitusi.\n5. Periksa dimensi, arah, dan batas hasil.\n\nRumus dan syarat model mengikuti [MS3103_PindahPanasMassa-09-2024.pdf](https://drive.google.com/file/d/1yaNiDcqYWkjAc_HaWTic0ubi3ItH0jlG/view)."
      }
    ],
    "checkpoints": [
      "Saya memeriksa bentuk benda dan rentang korelasi.",
      "Saya dapat menjelaskan alasan memilih model tanpa langsung memasukkan angka."
    ],
    "simulation": {
      "id": "ht-m09-diagram",
      "type": "heat-transfer-diagram",
      "title": "Skema konsep",
      "caption": "Skema konsep tanpa skala. Angka pada contoh belajar bukan data ujian.",
      "playback": false,
      "params": [],
      "data": {
        "model": "convection",
        "sourceTopic": 9,
        "synthetic": 1
      }
    }
  },
  {
    "id": "ht-m10-material",
    "kind": "material",
    "slug": "ht-m10-material",
    "title": "Konveksi di pipa dan anulus",
    "estimatedMinutes": 14,
    "tags": [
      "m10"
    ],
    "examHook": {
      "prompt": "Fluida masuk pipa bersuhu dinding tetap. Mengapa beda suhu mengecil sepanjang pipa?",
      "targetOutcome": "Pilih model, jelaskan syaratnya, dan periksa hasil pada topik ini."
    },
    "body": "Fluida menerima kalor selama bergerak, sehingga suhu curahnya berubah. Kita perlu dua pemeriksaan: apakah profil kecepatan sudah berkembang dan apakah profil termal sudah berkembang. Pada fluida ber-Pr besar, daerah masuk termal bisa jauh lebih panjang. Suhu dinding tetap juga berbeda dari fluks dinding tetap.",
    "keyFormula": {
      "label": "Hubungan utama",
      "latex": "\\frac{T_s-T_{m,o}}{T_s-T_{m,i}}=\\exp\\!\\left(-\\frac{\\bar hPL}{\\dot m c_p}\\right),\\qquad D_h=\\frac{4A_c}{P_w}",
      "note": "Hubungan eksponensial memakai Ts tetap, h rata-rata, sifat tetap, serta rugi aksial kecil. Pw adalah perimeter basah; perimeter yang dipanaskan P bisa berbeda."
    },
    "microUnits": [
      {
        "id": "ht-m10-model",
        "title": "Pilih model dari kondisi soal",
        "intuition": "Fluida menerima kalor selama bergerak, sehingga suhu curahnya berubah. Kita perlu dua pemeriksaan: apakah profil kecepatan sudah berkembang dan apakah profil termal sudah berkembang. Pada fluida ber-Pr besar, daerah masuk termal bisa jauh lebih panjang. Suhu dinding tetap juga berbeda dari fluks dinding tetap.",
        "formal": "$$\n\\frac{T_s-T_{m,o}}{T_s-T_{m,i}}=\\exp\\!\\left(-\\frac{\\bar hPL}{\\dot m c_p}\\right),\\qquad D_h=\\frac{4A_c}{P_w}\n$$",
        "validityBounds": "Hubungan eksponensial memakai Ts tetap, h rata-rata, sifat tetap, serta rugi aksial kecil. Pw adalah perimeter basah; perimeter yang dipanaskan P bisa berbeda.",
        "decisionCheck": {
          "id": "ht-m10-decision",
          "prompt": "Re kecil, tetapi daerah masuk termal lebih panjang dari pipa. Apakah Nu=3.66 langsung sah?",
          "options": [
            {
              "id": "o1",
              "label": "Tidak; pilih korelasi daerah masuk termal.",
              "feedback": "Laminar dan berkembang penuh adalah dua syarat berbeda."
            },
            {
              "id": "o2",
              "label": "Ya; Re kecil cukup.",
              "feedback": "Periksa syarat model: Hubungan eksponensial memakai Ts tetap, h rata-rata, sifat tetap, serta rugi aksial kecil. Pw adalah perimeter basah; perimeter yang dipanaskan P bisa berbeda.",
              "misconceptionTag": "ht-m10-assumption-1"
            },
            {
              "id": "o3",
              "label": "Ya; semua aliran pipa memiliki Nu tetap.",
              "feedback": "Periksa syarat model: Hubungan eksponensial memakai Ts tetap, h rata-rata, sifat tetap, serta rugi aksial kecil. Pw adalah perimeter basah; perimeter yang dipanaskan P bisa berbeda.",
              "misconceptionTag": "ht-m10-assumption-2"
            }
          ],
          "correctOptionId": "o1",
          "hint": "Hubungan eksponensial memakai Ts tetap, h rata-rata, sifat tetap, serta rugi aksial kecil. Pw adalah perimeter basah; perimeter yang dipanaskan P bisa berbeda.",
          "explanation": "Laminar dan berkembang penuh adalah dua syarat berbeda."
        }
      },
      {
        "id": "ht-m10-limits",
        "title": "Nu bergantung pada syarat dinding",
        "intuition": "Pipa bundar laminar yang berkembang penuh memberi $Nu=3.66$ untuk suhu dinding tetap dan $Nu=4.36$ untuk fluks tetap. Angka tersebut bukan nilai umum untuk daerah masuk atau anulus. Pada anulus, definisikan $D_i$ sebagai diameter luar pipa dalam dan $D_o$ sebagai diameter dalam selubung. Gunakan rasio $D_i/D_o$ serta sisi yang menerima kalor. Kedua dinding memberi $D_h=D_o-D_i$, tetapi jika hanya pipa dalam panas, luas panasnya $\\pi D_iL$.",
        "formal": "Jika $\\bar hPL/(\\dot mc_p)=1$, $T_s=100^\\circ\\mathrm C$, dan $T_{m,i}=20^\\circ\\mathrm C$, maka $T_{m,o}=100-80e^{-1}=70.6^\\circ\\mathrm C$. Suhu keluar masih di bawah suhu dinding.",
        "validityBounds": "Hubungan eksponensial memakai Ts tetap, h rata-rata, sifat tetap, serta rugi aksial kecil. Pw adalah perimeter basah; perimeter yang dipanaskan P bisa berbeda."
      }
    ],
    "derivations": [
      {
        "id": "ht-m10-flow",
        "title": "Urutan kerja dan pemeriksaan",
        "content": "1. Tandai sistem dan besaran yang dicari.\n2. Catat data beserta satuan dan asalnya.\n3. Pilih model serta uji syaratnya.\n4. Tulis hubungan simbolik sebelum substitusi.\n5. Periksa dimensi, arah, dan batas hasil.\n\nRumus dan syarat model mengikuti [MS3103_PindahPanasMassa-10-2024.pdf](https://drive.google.com/file/d/124pwJDyqZCgyfnmXNDj3RfJKiM20Bgjh/view)."
      }
    ],
    "checkpoints": [
      "Saya membedakan perimeter basah, perimeter panas, dan daerah masuk.",
      "Saya dapat menjelaskan alasan memilih model tanpa langsung memasukkan angka."
    ],
    "simulation": {
      "id": "ht-m10-diagram",
      "type": "heat-transfer-diagram",
      "title": "Skema konsep",
      "caption": "Skema konsep tanpa skala. Angka pada contoh belajar bukan data ujian.",
      "playback": false,
      "params": [],
      "data": {
        "model": "internal-flow",
        "sourceTopic": 10,
        "synthetic": 1
      }
    }
  },
  {
    "id": "ht-m11-material",
    "kind": "material",
    "slug": "ht-m11-material",
    "title": "Konveksi bebas dan pemilihan korelasi",
    "estimatedMinutes": 14,
    "tags": [
      "m11"
    ],
    "examHook": {
      "prompt": "Pelat panas berada dalam fluida diam. Apa yang menggerakkan aliran tanpa pompa?",
      "targetOutcome": "Pilih model, jelaskan syaratnya, dan periksa hasil pada topik ini."
    },
    "body": "Pemanasan mengubah massa jenis fluida. Dalam medan gravitasi, perbedaan massa jenis menghasilkan gaya apung. **Konveksi bebas** menggabungkan pengaruh apung, viskositas, dan difusi termal. Bentuk serta arah permukaan menentukan apakah fluida panas mudah naik atau terhalang. Kita menghitung Ra sebelum memilih korelasi.",
    "keyFormula": {
      "label": "Hubungan utama",
      "latex": "Ra_L=Gr_LPr=\\frac{g\\beta|T_s-T_\\infty|L^3}{\\nu\\alpha}",
      "note": "Panjang acuan pelat vertikal adalah tinggi. Untuk banyak korelasi pelat horizontal, panjang acuannya A/P. Sifat biasanya mengikuti suhu film."
    },
    "microUnits": [
      {
        "id": "ht-m11-model",
        "title": "Pilih model dari kondisi soal",
        "intuition": "Pemanasan mengubah massa jenis fluida. Dalam medan gravitasi, perbedaan massa jenis menghasilkan gaya apung. **Konveksi bebas** menggabungkan pengaruh apung, viskositas, dan difusi termal. Bentuk serta arah permukaan menentukan apakah fluida panas mudah naik atau terhalang. Kita menghitung Ra sebelum memilih korelasi.",
        "formal": "$$\nRa_L=Gr_LPr=\\frac{g\\beta|T_s-T_\\infty|L^3}{\\nu\\alpha}\n$$",
        "validityBounds": "Panjang acuan pelat vertikal adalah tinggi. Untuk banyak korelasi pelat horizontal, panjang acuannya A/P. Sifat biasanya mengikuti suhu film.",
        "decisionCheck": {
          "id": "ht-m11-decision",
          "prompt": "Data memberi Ra sekitar 10¹², tetapi rumus yang tersedia dibatasi aliran laminar. Apa respons yang tepat?",
          "options": [
            {
              "id": "o1",
              "label": "Jelaskan ketidaksesuaian rentang sebelum menafsirkan hasil.",
              "feedback": "Data dan syarat korelasi harus saling cocok. Soal dapat memuat asumsi yang perlu diuji."
            },
            {
              "id": "o2",
              "label": "Ubah Ra agar sesuai rumus.",
              "feedback": "Periksa syarat model: Panjang acuan pelat vertikal adalah tinggi. Untuk banyak korelasi pelat horizontal, panjang acuannya A/P. Sifat biasanya mengikuti suhu film.",
              "misconceptionTag": "ht-m11-assumption-1"
            },
            {
              "id": "o3",
              "label": "Anggap kata laminar pada soal selalu membuktikan model.",
              "feedback": "Periksa syarat model: Panjang acuan pelat vertikal adalah tinggi. Untuk banyak korelasi pelat horizontal, panjang acuannya A/P. Sifat biasanya mengikuti suhu film.",
              "misconceptionTag": "ht-m11-assumption-2"
            }
          ],
          "correctOptionId": "o1",
          "hint": "Panjang acuan pelat vertikal adalah tinggi. Untuk banyak korelasi pelat horizontal, panjang acuannya A/P. Sifat biasanya mengikuti suhu film.",
          "explanation": "Data dan syarat korelasi harus saling cocok. Soal dapat memuat asumsi yang perlu diuji."
        }
      },
      {
        "id": "ht-m11-limits",
        "title": "Orientasi dan rentang tidak boleh dilewati",
        "intuition": "Pelat panas menghadap atas dan menghadap bawah tidak memakai korelasi yang sama. Ra besar juga dapat menolak asumsi laminar. Jika rumus pada ujian bertentangan dengan hasil Ra, tunjukkan hasil formal dan jelaskan batasnya. Untuk konveksi campuran, rasio $Gr/Re^2$ membantu menilai pengaruh apung.",
        "formal": "Pelat persegi sisi 0.4 m memiliki $A/P=0.16/1.6=0.1\\,\\mathrm m$. Memakai 0.4 m akan menaikkan Ra sebesar $(0.4/0.1)^3=64$ kali. Pilihan panjang dapat mengubah keputusan model.",
        "validityBounds": "Panjang acuan pelat vertikal adalah tinggi. Untuk banyak korelasi pelat horizontal, panjang acuannya A/P. Sifat biasanya mengikuti suhu film."
      }
    ],
    "derivations": [
      {
        "id": "ht-m11-flow",
        "title": "Urutan kerja dan pemeriksaan",
        "content": "1. Tandai sistem dan besaran yang dicari.\n2. Catat data beserta satuan dan asalnya.\n3. Pilih model serta uji syaratnya.\n4. Tulis hubungan simbolik sebelum substitusi.\n5. Periksa dimensi, arah, dan batas hasil.\n\nRumus dan syarat model mengikuti [MS3103_PindahPanasMassa-11-2024.pdf](https://drive.google.com/file/d/1olssQ78xc202U3buu-_sGNdaLGzKYMwJ/view)."
      }
    ],
    "checkpoints": [
      "Saya memeriksa arah permukaan, panjang acuan, dan Ra.",
      "Saya dapat menjelaskan alasan memilih model tanpa langsung memasukkan angka."
    ],
    "simulation": {
      "id": "ht-m11-diagram",
      "type": "heat-transfer-diagram",
      "title": "Skema konsep",
      "caption": "Skema konsep tanpa skala. Angka pada contoh belajar bukan data ujian.",
      "playback": false,
      "params": [],
      "data": {
        "model": "natural",
        "sourceTopic": 11,
        "synthetic": 1
      }
    }
  },
  {
    "id": "ht-m12-material",
    "kind": "material",
    "slug": "ht-m12-material",
    "title": "Pendidihan dan kondensasi",
    "estimatedMinutes": 14,
    "tags": [
      "m12"
    ],
    "examHook": {
      "prompt": "Daya pemanas terus naik. Mengapa permukaan dapat makin panas setelah kemampuan pembuangan kalor menurun?",
      "targetOutcome": "Pilih model, jelaskan syaratnya, dan periksa hasil pada topik ini."
    },
    "body": "Perubahan fase membawa kalor laten. Pada **pendidihan nukleat**, gelembung membantu melepas kalor. Setelah fluks kritis, lapisan uap dapat menghambat kontak cairan dengan permukaan. Pada **kondensasi film**, lapisan cairan menambah tahanan. Kita perlu mengenali rezim sebelum memilih korelasi.",
    "keyFormula": {
      "label": "Hubungan utama",
      "latex": "\\dot m=\\frac{q}{h_{fg}},\\qquad \\Delta T_e=T_s-T_{sat}",
      "note": "Gunakan suhu jenuh pada tekanan kerja, bukan selalu 100°C. Rohsenow memerlukan sifat cairan serta konstanta pasangan cairan-permukaan."
    },
    "microUnits": [
      {
        "id": "ht-m12-model",
        "title": "Pilih model dari kondisi soal",
        "intuition": "Perubahan fase membawa kalor laten. Pada **pendidihan nukleat**, gelembung membantu melepas kalor. Setelah fluks kritis, lapisan uap dapat menghambat kontak cairan dengan permukaan. Pada **kondensasi film**, lapisan cairan menambah tahanan. Kita perlu mengenali rezim sebelum memilih korelasi.",
        "formal": "$$\n\\dot m=\\frac{q}{h_{fg}},\\qquad \\Delta T_e=T_s-T_{sat}\n$$",
        "validityBounds": "Gunakan suhu jenuh pada tekanan kerja, bukan selalu 100°C. Rohsenow memerlukan sifat cairan serta konstanta pasangan cairan-permukaan.",
        "decisionCheck": {
          "id": "ht-m12-decision",
          "prompt": "Tabel tidak memberi k cairan atau Pr untuk persamaan Rohsenow. Apa yang sebaiknya kita laporkan?",
          "options": [
            {
              "id": "o1",
              "label": "Hasil bersyarat dan data sifat yang masih dibutuhkan.",
              "feedback": "Data yang kurang tidak menjadi pasti setelah substitusi. Pisahkan batas kritis dari kondisi operasi."
            },
            {
              "id": "o2",
              "label": "Angka pasti dengan mengarang Pr.",
              "feedback": "Periksa syarat model: Gunakan suhu jenuh pada tekanan kerja, bukan selalu 100°C. Rohsenow memerlukan sifat cairan serta konstanta pasangan cairan-permukaan.",
              "misconceptionTag": "ht-m12-assumption-1"
            },
            {
              "id": "o3",
              "label": "Fluks kritis sebagai fluks operasi.",
              "feedback": "Periksa syarat model: Gunakan suhu jenuh pada tekanan kerja, bukan selalu 100°C. Rohsenow memerlukan sifat cairan serta konstanta pasangan cairan-permukaan.",
              "misconceptionTag": "ht-m12-assumption-2"
            }
          ],
          "correctOptionId": "o1",
          "hint": "Gunakan suhu jenuh pada tekanan kerja, bukan selalu 100°C. Rohsenow memerlukan sifat cairan serta konstanta pasangan cairan-permukaan.",
          "explanation": "Data yang kurang tidak menjadi pasti setelah substitusi. Pisahkan batas kritis dari kondisi operasi."
        }
      },
      {
        "id": "ht-m12-limits",
        "title": "Periksa data sifat dan susunan permukaan",
        "intuition": "Rohsenow memberi $q^{\\prime\\prime}\\propto[\\Delta T_e/(C_{sf}h_{fg}Pr_l^n)]^3$ saat sifat tetap. Jika k cairan tidak tersedia, Pr dan hasil dapat belum pasti. Pada kondensasi, film makin tebal ke bawah. Susunan pipa vertikal dapat menambah cairan pada pipa di bawahnya.",
        "formal": "Jika kalor laten $h_{fg}=2.0\\times10^6\\,\\mathrm{J/kg}$ dan daya yang benar-benar menguapkan cairan 2 kW, $\\dot m=2000/(2.0\\times10^6)=0.001\\,\\mathrm{kg/s}$. Panas untuk menaikkan suhu cairan belum termasuk angka ini.",
        "validityBounds": "Gunakan suhu jenuh pada tekanan kerja, bukan selalu 100°C. Rohsenow memerlukan sifat cairan serta konstanta pasangan cairan-permukaan."
      }
    ],
    "derivations": [
      {
        "id": "ht-m12-flow",
        "title": "Urutan kerja dan pemeriksaan",
        "content": "1. Tandai sistem dan besaran yang dicari.\n2. Catat data beserta satuan dan asalnya.\n3. Pilih model serta uji syaratnya.\n4. Tulis hubungan simbolik sebelum substitusi.\n5. Periksa dimensi, arah, dan batas hasil.\n\nRumus dan syarat model mengikuti [MS3103_PindahPanasMassa-12-2024.pdf](https://drive.google.com/file/d/13GUmZeO6I74Bj3UDZtmjiaq0asO6bfxo/view)."
      }
    ],
    "checkpoints": [
      "Saya membedakan suhu curah, suhu jenuh, superheat, dan batas kritis.",
      "Saya dapat menjelaskan alasan memilih model tanpa langsung memasukkan angka."
    ],
    "simulation": {
      "id": "ht-m12-diagram",
      "type": "heat-transfer-diagram",
      "title": "Skema konsep",
      "caption": "Skema konsep tanpa skala. Angka pada contoh belajar bukan data ujian.",
      "playback": false,
      "params": [],
      "data": {
        "model": "boiling",
        "sourceTopic": 12,
        "synthetic": 1
      }
    }
  },
  {
    "id": "ht-m13-material",
    "kind": "material",
    "slug": "ht-m13-material",
    "title": "Penukar kalor: LMTD dan efektivitas",
    "estimatedMinutes": 14,
    "tags": [
      "m13"
    ],
    "examHook": {
      "prompt": "Suhu masuk kedua aliran diketahui, tetapi suhu keluarnya belum ada. Metode mana yang lebih langsung?",
      "targetOutcome": "Pilih model, jelaskan syaratnya, dan periksa hasil pada topik ini."
    },
    "body": "Dua aliran bertukar kalor lewat dinding. Neraca energi menghubungkan suhu masuk dan keluar. **LMTD** cocok saat beda suhu ujung dapat kita tentukan. **Efektivitas-NTU** lebih langsung saat luas, U, dan suhu masuk diketahui, tetapi suhu keluar belum ada. Pilih metode dari data, bukan dari kebiasaan.",
    "keyFormula": {
      "label": "Hubungan utama",
      "latex": "q=C_h(T_{h,i}-T_{h,o})=C_c(T_{c,o}-T_{c,i}),\\quad C=\\dot mc_p",
      "note": "Neraca ini menganggap keadaan tunak, rugi ke luar kecil, dan tidak ada kerja. Untuk perubahan fase, gunakan perubahan entalpi yang sesuai."
    },
    "microUnits": [
      {
        "id": "ht-m13-model",
        "title": "Pilih model dari kondisi soal",
        "intuition": "Dua aliran bertukar kalor lewat dinding. Neraca energi menghubungkan suhu masuk dan keluar. **LMTD** cocok saat beda suhu ujung dapat kita tentukan. **Efektivitas-NTU** lebih langsung saat luas, U, dan suhu masuk diketahui, tetapi suhu keluar belum ada. Pilih metode dari data, bukan dari kebiasaan.",
        "formal": "$$\nq=C_h(T_{h,i}-T_{h,o})=C_c(T_{c,o}-T_{c,i}),\\quad C=\\dot mc_p\n$$",
        "validityBounds": "Neraca ini menganggap keadaan tunak, rugi ke luar kecil, dan tidak ada kerja. Untuk perubahan fase, gunakan perubahan entalpi yang sesuai.",
        "decisionCheck": {
          "id": "ht-m13-decision",
          "prompt": "UA dan kedua suhu masuk diketahui, tetapi suhu keluar belum diketahui. Pilihan awal mana yang tepat?",
          "options": [
            {
              "id": "o1",
              "label": "Gunakan efektivitas-NTU dan neraca energi.",
              "feedback": "NTU memakai data yang sudah tersedia. Suhu keluar mengikuti q dan kapasitas tiap aliran."
            },
            {
              "id": "o2",
              "label": "Tebak kedua suhu keluar sebagai data tetap.",
              "feedback": "Periksa syarat model: Neraca ini menganggap keadaan tunak, rugi ke luar kecil, dan tidak ada kerja. Untuk perubahan fase, gunakan perubahan entalpi yang sesuai.",
              "misconceptionTag": "ht-m13-assumption-1"
            },
            {
              "id": "o3",
              "label": "Ganti beda suhu dengan selisih dua suhu masuk untuk semua posisi.",
              "feedback": "Periksa syarat model: Neraca ini menganggap keadaan tunak, rugi ke luar kecil, dan tidak ada kerja. Untuk perubahan fase, gunakan perubahan entalpi yang sesuai.",
              "misconceptionTag": "ht-m13-assumption-2"
            }
          ],
          "correctOptionId": "o1",
          "hint": "Neraca ini menganggap keadaan tunak, rugi ke luar kecil, dan tidak ada kerja. Untuk perubahan fase, gunakan perubahan entalpi yang sesuai.",
          "explanation": "NTU memakai data yang sudah tersedia. Suhu keluar mengikuti q dan kapasitas tiap aliran."
        }
      },
      {
        "id": "ht-m13-limits",
        "title": "Pasangkan suhu ujung sesuai arah aliran",
        "intuition": "Untuk aliran berlawanan, $\\Delta T_1=T_{h,i}-T_{c,o}$ dan $\\Delta T_2=T_{h,o}-T_{c,i}$. Lalu $\\Delta T_{lm}=(\\Delta T_1-\\Delta T_2)/\\ln(\\Delta T_1/\\Delta T_2)$. Metode NTU memakai $\\varepsilon=q/[C_{min}(T_{h,i}-T_{c,i})]$, $NTU=UA/C_{min}$, dan $C_r=C_{min}/C_{max}$.",
        "formal": "Dengan $C_h=2\\,\\mathrm{kW/K}$, $C_c=3\\,\\mathrm{kW/K}$, beda suhu masuk 60 K, dan $\\varepsilon=0.7$, $q=0.7(2)(60)=84\\,\\mathrm{kW}$. Aliran panas turun 42 K; aliran dingin naik 28 K. Kedua neraca memberi q yang sama.",
        "validityBounds": "Neraca ini menganggap keadaan tunak, rugi ke luar kecil, dan tidak ada kerja. Untuk perubahan fase, gunakan perubahan entalpi yang sesuai."
      }
    ],
    "derivations": [
      {
        "id": "ht-m13-flow",
        "title": "Urutan kerja dan pemeriksaan",
        "content": "1. Tandai sistem dan besaran yang dicari.\n2. Catat data beserta satuan dan asalnya.\n3. Pilih model serta uji syaratnya.\n4. Tulis hubungan simbolik sebelum substitusi.\n5. Periksa dimensi, arah, dan batas hasil.\n\nRumus dan syarat model mengikuti [MS3103_PindahPanasMassa-13-2024.pdf](https://drive.google.com/file/d/1ccnwg1ZMbn_afq7tPATl134xLH5Grbel/view)."
      }
    ],
    "checkpoints": [
      "Saya memeriksa Cmin, pasangan suhu, dan neraca kedua aliran.",
      "Saya dapat menjelaskan alasan memilih model tanpa langsung memasukkan angka."
    ],
    "simulation": {
      "id": "ht-m13-diagram",
      "type": "heat-transfer-diagram",
      "title": "Skema konsep",
      "caption": "Skema konsep tanpa skala. Angka pada contoh belajar bukan data ujian.",
      "playback": false,
      "params": [],
      "data": {
        "model": "exchanger",
        "sourceTopic": 13,
        "synthetic": 1
      }
    }
  },
  {
    "id": "ht-m14-material",
    "kind": "material",
    "slug": "ht-m14-material",
    "title": "Radiasi permukaan dan pita panjang gelombang",
    "estimatedMinutes": 14,
    "tags": [
      "m14"
    ],
    "examHook": {
      "prompt": "Detektor hanya menerima radiasi pada satu pita. Mengapa εσT⁴ saja belum menjawab daya dalam pita?",
      "targetOutcome": "Pilih model, jelaskan syaratnya, dan periksa hasil pada topik ini."
    },
    "body": "Benda memancarkan energi pada berbagai panjang gelombang. **Daya pancar total** adalah daya radiasi yang dipancarkan per luas permukaan, dalam W/m², setelah seluruh spektrum dijumlahkan. **Fraksi radiasi benda hitam** F menyatakan bagian energi di bawah panjang gelombang tertentu. Untuk pita, kita mengurangkan dua fraksi. Bedakan energi yang dipancarkan permukaan dari kalor bersih setelah menerima radiasi lingkungan.",
    "keyFormula": {
      "label": "Hubungan utama",
      "latex": "E_b=\\sigma T^4,\\qquad E_{\\lambda_1-\\lambda_2}=\\varepsilon\\sigma T^4\\left[F(\\lambda_2T)-F(\\lambda_1T)\\right]",
      "note": "Bentuk pita ini memakai emisivitas konstan pada pita. Gunakan T dalam K dan satuan λ yang sama dengan tabel, biasanya μm."
    },
    "microUnits": [
      {
        "id": "ht-m14-model",
        "title": "Pilih model dari kondisi soal",
        "intuition": "Benda memancarkan energi pada berbagai panjang gelombang. **Daya pancar total** adalah daya radiasi yang dipancarkan per luas permukaan, dalam W/m², setelah seluruh spektrum dijumlahkan. **Fraksi radiasi benda hitam** F menyatakan bagian energi di bawah panjang gelombang tertentu. Untuk pita, kita mengurangkan dua fraksi. Bedakan energi yang dipancarkan permukaan dari kalor bersih setelah menerima radiasi lingkungan.",
        "formal": "$$\nE_b=\\sigma T^4,\\qquad E_{\\lambda_1-\\lambda_2}=\\varepsilon\\sigma T^4\\left[F(\\lambda_2T)-F(\\lambda_1T)\\right]\n$$",
        "validityBounds": "Bentuk pita ini memakai emisivitas konstan pada pita. Gunakan T dalam K dan satuan λ yang sama dengan tabel, biasanya μm.",
        "decisionCheck": {
          "id": "ht-m14-decision",
          "prompt": "Tabel memakai λT dalam μm·K, tetapi lembar soal menulis mm. Apa yang harus dilakukan?",
          "options": [
            {
              "id": "o1",
              "label": "Samakan satuan dengan tabel dan nyatakan jika μm hanya dugaan koreksi.",
              "feedback": "mm dapat dikonversi ke μm. Jika isi soal mengarah pada salah cetak, pisahkan hasil tafsir literal dan tafsir koreksi."
            },
            {
              "id": "o2",
              "label": "Ganti satuan diam-diam.",
              "feedback": "Periksa syarat model: Bentuk pita ini memakai emisivitas konstan pada pita. Gunakan T dalam K dan satuan λ yang sama dengan tabel, biasanya μm.",
              "misconceptionTag": "ht-m14-assumption-1"
            },
            {
              "id": "o3",
              "label": "Campur mm dan μm karena keduanya panjang.",
              "feedback": "Periksa syarat model: Bentuk pita ini memakai emisivitas konstan pada pita. Gunakan T dalam K dan satuan λ yang sama dengan tabel, biasanya μm.",
              "misconceptionTag": "ht-m14-assumption-2"
            }
          ],
          "correctOptionId": "o1",
          "hint": "Bentuk pita ini memakai emisivitas konstan pada pita. Gunakan T dalam K dan satuan λ yang sama dengan tabel, biasanya μm.",
          "explanation": "Perbedaan mm dan μm mengubah λT seribu kali. Ubah satuan secara sah; jika menduga salah cetak, tulis alasan dan hasil bersyaratnya."
        }
      },
      {
        "id": "ht-m14-limits",
        "title": "Pisahkan sifat dan besaran radiasi",
        "intuition": "Permukaan menerima iradiasi G dan mengeluarkan radiositas J. Untuk permukaan opak difus abu-abu, $J=\\varepsilon\\sigma T^4+(1-\\varepsilon)G$ dan $q^{\\prime\\prime}=J-G$. Sifat memenuhi $\\alpha+\\rho+\\tau=1$. Untuk opak, $\\tau=0$. Hukum Kirchhoff perlu syarat spektral dan kesetimbangan yang sesuai.",
        "formal": "Jika tabel memberi $F_1=0.30$ dan $F_2=0.65$, pita memuat 35% emisi benda hitam. Pada emisivitas abu-abu 0.8, daya pita adalah $0.8(0.35)A\\sigma T^4$. Kita mengurangkan fraksi, bukan panjang gelombang.",
        "validityBounds": "Bentuk pita ini memakai emisivitas konstan pada pita. Gunakan T dalam K dan satuan λ yang sama dengan tabel, biasanya μm."
      }
    ],
    "derivations": [
      {
        "id": "ht-m14-flow",
        "title": "Urutan kerja dan pemeriksaan",
        "content": "1. Tandai sistem dan besaran yang dicari.\n2. Catat data beserta satuan dan asalnya.\n3. Pilih model serta uji syaratnya.\n4. Tulis hubungan simbolik sebelum substitusi.\n5. Periksa dimensi, arah, dan batas hasil.\n\nRumus dan syarat model mengikuti [MS3103_PindahPanasMassa-14-2024.pdf](https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view)."
      }
    ],
    "checkpoints": [
      "Saya membedakan emisi, iradiasi, radiositas, dan kalor bersih.",
      "Saya dapat menjelaskan alasan memilih model tanpa langsung memasukkan angka."
    ],
    "simulation": {
      "id": "ht-m14-diagram",
      "type": "heat-transfer-diagram",
      "title": "Skema konsep",
      "caption": "Skema konsep tanpa skala. Angka pada contoh belajar bukan data ujian.",
      "playback": false,
      "params": [],
      "data": {
        "model": "radiation",
        "sourceTopic": 14,
        "synthetic": 1
      }
    }
  },
  {
    "id": "ht-m15-material",
    "kind": "material",
    "slug": "ht-m15-material",
    "title": "Pertukaran radiasi dan faktor pandang",
    "estimatedMinutes": 14,
    "tags": [
      "m15"
    ],
    "examHook": {
      "prompt": "Dua silinder sepusat memiliki luas berbeda. Apakah faktor pandangnya sama dua arah?",
      "targetOutcome": "Pilih model, jelaskan syaratnya, dan periksa hasil pada topik ini."
    },
    "body": "Tidak semua radiasi dari satu permukaan mencapai permukaan lain. **Faktor pandang** F menyatakan fraksi yang mencapai permukaan tujuan secara langsung. Faktor ini ditentukan geometri, bukan suhu. Kita memakai aturan resiprositas dan jumlah untuk memeriksa faktor pandang sebelum menyusun neraca radiositas.",
    "keyFormula": {
      "label": "Hubungan utama",
      "latex": "A_iF_{ij}=A_jF_{ji},\\qquad \\sum_jF_{ij}=1",
      "note": "Jumlah sama dengan satu berlaku untuk selubung tertutup, termasuk bukaan yang dimodelkan sebagai permukaan. Permukaan cekung dapat melihat dirinya sendiri."
    },
    "microUnits": [
      {
        "id": "ht-m15-model",
        "title": "Pilih model dari kondisi soal",
        "intuition": "Tidak semua radiasi dari satu permukaan mencapai permukaan lain. **Faktor pandang** F menyatakan fraksi yang mencapai permukaan tujuan secara langsung. Faktor ini ditentukan geometri, bukan suhu. Kita memakai aturan resiprositas dan jumlah untuk memeriksa faktor pandang sebelum menyusun neraca radiositas.",
        "formal": "$$\nA_iF_{ij}=A_jF_{ji},\\qquad \\sum_jF_{ij}=1\n$$",
        "validityBounds": "Jumlah sama dengan satu berlaku untuk selubung tertutup, termasuk bukaan yang dimodelkan sebagai permukaan. Permukaan cekung dapat melihat dirinya sendiri.",
        "decisionCheck": {
          "id": "ht-m15-decision",
          "prompt": "Dua silinder panjang sepusat membentuk selubung radiasi. Permukaan 1 adalah sisi luar silinder dalam dan permukaan 2 adalah sisi dalam silinder luar. Abaikan ujung sehingga $F_{12}=1$. Jika $A_2=2A_1$, berapa $F_{21}$?",
          "options": [
            {
              "id": "o1",
              "label": "0.5, dari resiprositas.",
              "feedback": "A1F12=A2F21 memberi F21=A1/A2=0.5. Faktor pandang tidak boleh melebihi satu."
            },
            {
              "id": "o2",
              "label": "1, karena F12=1.",
              "feedback": "Periksa syarat model: Jumlah sama dengan satu berlaku untuk selubung tertutup, termasuk bukaan yang dimodelkan sebagai permukaan. Permukaan cekung dapat melihat dirinya sendiri.",
              "misconceptionTag": "ht-m15-assumption-1"
            },
            {
              "id": "o3",
              "label": "2, karena luas luar dua kali.",
              "feedback": "Periksa syarat model: Jumlah sama dengan satu berlaku untuk selubung tertutup, termasuk bukaan yang dimodelkan sebagai permukaan. Permukaan cekung dapat melihat dirinya sendiri.",
              "misconceptionTag": "ht-m15-assumption-2"
            }
          ],
          "correctOptionId": "o1",
          "hint": "Jumlah sama dengan satu berlaku untuk selubung tertutup, termasuk bukaan yang dimodelkan sebagai permukaan. Permukaan cekung dapat melihat dirinya sendiri.",
          "explanation": "A1F12=A2F21 memberi F21=A1/A2=0.5. Faktor pandang tidak boleh melebihi satu."
        }
      },
      {
        "id": "ht-m15-limits",
        "title": "Susun tahanan permukaan dan ruang",
        "intuition": "Untuk selubung tertutup dengan dua permukaan opak, difus, abu-abu, dan bersuhu seragam, $q=(\\sigma T_1^4-\\sigma T_2^4)/[(1-\\varepsilon_1)/(A_1\\varepsilon_1)+1/(A_1F_{12})+(1-\\varepsilon_2)/(A_2\\varepsilon_2)]$. Dinding adiabatik yang meradiasi ulang memenuhi $J=G=\\sigma T^4$ jika emisivitas positif. Reflektivitas saja belum menentukan suhunya.",
        "formal": "Untuk dua pelat hitam besar, $F_{12}=1$ dan tahanan permukaan nol. Maka $q/A=\\sigma(T_1^4-T_2^4)$. Jika kedua suhu sama, kalor bersih nol meski masing-masing tetap memancarkan radiasi.",
        "validityBounds": "Jumlah sama dengan satu berlaku untuk selubung tertutup, termasuk bukaan yang dimodelkan sebagai permukaan. Permukaan cekung dapat melihat dirinya sendiri."
      }
    ],
    "derivations": [
      {
        "id": "ht-m15-flow",
        "title": "Urutan kerja dan pemeriksaan",
        "content": "1. Tandai sistem dan besaran yang dicari.\n2. Catat data beserta satuan dan asalnya.\n3. Pilih model serta uji syaratnya.\n4. Tulis hubungan simbolik sebelum substitusi.\n5. Periksa dimensi, arah, dan batas hasil.\n\nRumus dan syarat model mengikuti [MS3103_PindahPanasMassa-15-2024.pdf](https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view)."
      }
    ],
    "checkpoints": [
      "Saya memeriksa jumlah faktor pandang dan neraca setiap permukaan.",
      "Saya dapat menjelaskan alasan memilih model tanpa langsung memasukkan angka."
    ],
    "simulation": {
      "id": "ht-m15-diagram",
      "type": "heat-transfer-diagram",
      "title": "Skema konsep",
      "caption": "Skema konsep tanpa skala. Angka pada contoh belajar bukan data ujian.",
      "playback": false,
      "params": [],
      "data": {
        "model": "radiation-network",
        "sourceTopic": 15,
        "synthetic": 1
      }
    }
  },
  {
    "id": "ht-m16-material",
    "kind": "material",
    "slug": "ht-m16-material",
    "title": "Difusi massa dan reaksi permukaan",
    "estimatedMinutes": 14,
    "tags": [
      "m16"
    ],
    "examHook": {
      "prompt": "Gas membawa zat ke permukaan yang bereaksi. Apa yang membatasi laju: difusi atau reaksi?",
      "targetOutcome": "Pilih model, jelaskan syaratnya, dan periksa hasil pada topik ini."
    },
    "body": "Perbedaan konsentrasi mendorong **difusi massa**. Fluks difusif harus menyebut dasar molar atau massa serta kerangka geraknya. Untuk spesies encer dalam medium hampir diam, hukum Fick memberi fluks dari gradien konsentrasi. Reaksi permukaan menambah hubungan antara konsentrasi permukaan dan konsumsi zat.",
    "keyFormula": {
      "label": "Hubungan utama",
      "latex": "N_A^{\\prime\\prime}=-D_{AB}\\frac{dC_A}{dx},\\qquad N_A^{\\prime\\prime}=\\frac{C_{A,b}}{\\delta/D_{AB}+1/k_s}",
      "note": "Bentuk tahanan seri memakai difusi tunak 1D, D tetap, lapisan diam, spesies encer, dan reaksi orde satu. D bersatuan m²/s; ks bersatuan m/s."
    },
    "microUnits": [
      {
        "id": "ht-m16-model",
        "title": "Pilih model dari kondisi soal",
        "intuition": "Perbedaan konsentrasi mendorong **difusi massa**. Fluks difusif harus menyebut dasar molar atau massa serta kerangka geraknya. Untuk spesies encer dalam medium hampir diam, hukum Fick memberi fluks dari gradien konsentrasi. Reaksi permukaan menambah hubungan antara konsentrasi permukaan dan konsumsi zat.",
        "formal": "$$\nN_A^{\\prime\\prime}=-D_{AB}\\frac{dC_A}{dx},\\qquad N_A^{\\prime\\prime}=\\frac{C_{A,b}}{\\delta/D_{AB}+1/k_s}\n$$",
        "validityBounds": "Bentuk tahanan seri memakai difusi tunak 1D, D tetap, lapisan diam, spesies encer, dan reaksi orde satu. D bersatuan m²/s; ks bersatuan m/s.",
        "decisionCheck": {
          "id": "ht-m16-decision",
          "prompt": "Hambatan δ/D jauh lebih besar dari 1/ks. Perubahan mana yang paling langsung menaikkan fluks?",
          "options": [
            {
              "id": "o1",
              "label": "Kurangi ketebalan lapisan difusi.",
              "feedback": "Difusi membatasi laju pada kondisi ini. Mempercepat reaksi yang sudah cepat memberi dampak kecil."
            },
            {
              "id": "o2",
              "label": "Naikkan ks saja tanpa mengubah lapisan.",
              "feedback": "Periksa syarat model: Bentuk tahanan seri memakai difusi tunak 1D, D tetap, lapisan diam, spesies encer, dan reaksi orde satu. D bersatuan m²/s; ks bersatuan m/s.",
              "misconceptionTag": "ht-m16-assumption-1"
            },
            {
              "id": "o3",
              "label": "Hapus konsentrasi curah dari model.",
              "feedback": "Periksa syarat model: Bentuk tahanan seri memakai difusi tunak 1D, D tetap, lapisan diam, spesies encer, dan reaksi orde satu. D bersatuan m²/s; ks bersatuan m/s.",
              "misconceptionTag": "ht-m16-assumption-2"
            }
          ],
          "correctOptionId": "o1",
          "hint": "Bentuk tahanan seri memakai difusi tunak 1D, D tetap, lapisan diam, spesies encer, dan reaksi orde satu. D bersatuan m²/s; ks bersatuan m/s.",
          "explanation": "Difusi membatasi laju pada kondisi ini. Mempercepat reaksi yang sudah cepat memberi dampak kecil."
        }
      },
      {
        "id": "ht-m16-limits",
        "title": "Difusi tak tunak memerlukan kondisi awal",
        "intuition": "Untuk benda semi-tak hingga dengan kadar permukaan tetap, $(w-w_s)/(w_i-w_s)=\\operatorname{erf}[x/(2\\sqrt{D_{AB}t})]$. Gunakan dasar kadar yang sama pada semua w. Jika reaksi terjadi di volume, tambahkan suku reaksi ke persamaan difusi. Reaksi permukaan masuk sebagai syarat batas.",
        "formal": "Jika $D=2\\times10^{-5}\\,\\mathrm{m^2/s}$, $\\delta=0.002\\,\\mathrm m$, $k_s=0.02\\,\\mathrm{m/s}$, dan $C_b=1\\,\\mathrm{mol/m^3}$, tahanan total 150 s/m. Maka $N_A^{\\prime\\prime}=0.00667\\,\\mathrm{mol/(m^2s)}$ dan $C_s=N_A^{\\prime\\prime}/k_s=0.333\\,\\mathrm{mol/m^3}$.",
        "validityBounds": "Bentuk tahanan seri memakai difusi tunak 1D, D tetap, lapisan diam, spesies encer, dan reaksi orde satu. D bersatuan m²/s; ks bersatuan m/s."
      }
    ],
    "derivations": [
      {
        "id": "ht-m16-flow",
        "title": "Urutan kerja dan pemeriksaan",
        "content": "1. Tandai sistem dan besaran yang dicari.\n2. Catat data beserta satuan dan asalnya.\n3. Pilih model serta uji syaratnya.\n4. Tulis hubungan simbolik sebelum substitusi.\n5. Periksa dimensi, arah, dan batas hasil.\n\nRumus dan syarat model mengikuti [MS3103_PindahPanasMassa-16-2024.pdf](https://drive.google.com/file/d/1q9OIO0q-zSUeLsOAJS93Dwly-Q0Utgue/view)."
      }
    ],
    "checkpoints": [
      "Saya membedakan reaksi di volume, reaksi permukaan, dan dasar konsentrasi.",
      "Saya dapat menjelaskan alasan memilih model tanpa langsung memasukkan angka."
    ],
    "simulation": {
      "id": "ht-m16-diagram",
      "type": "heat-transfer-diagram",
      "title": "Skema konsep",
      "caption": "Skema konsep tanpa skala. Angka pada contoh belajar bukan data ujian.",
      "playback": false,
      "params": [],
      "data": {
        "model": "diffusion-reaction",
        "sourceTopic": 16,
        "synthetic": 1
      }
    }
  }
];

export const practices: PracticeItem[] = [
  {
    "id": "ht-m01-practice",
    "kind": "practice",
    "slug": "ht-m01-practice",
    "title": "Latih pilihan model",
    "difficulty": "menengah",
    "estimatedMinutes": 12,
    "tags": [
      "m01"
    ],
    "intro": "Jelaskan alasanmu sebelum membuka pembahasan. Rumus tersedia; fokus pada pilihan model dan syaratnya.",
    "questions": [
      {
        "id": "ht-m01-decision",
        "prompt": "Pemanas menerima 100 W dan melepas 80 W. Apa keputusan model yang tepat?",
        "options": [
          {
            "id": "o1",
            "label": "Sertakan penyimpanan energi sebesar 20 W.",
            "feedback": "Daya tetap belum berarti tunak. Selisih 20 W menambah energi benda."
          },
          {
            "id": "o2",
            "label": "Anggap tunak karena dayanya tetap.",
            "feedback": "Periksa syarat model: Tentukan arah positif dan batas sistem yang sama pada semua suku. Pisahkan daya dalam W, energi dalam J, dan fluks dalam W/m².",
            "misconceptionTag": "ht-m01-assumption-1"
          },
          {
            "id": "o3",
            "label": "Tetapkan semua suhu sama.",
            "feedback": "Periksa syarat model: Tentukan arah positif dan batas sistem yang sama pada semua suku. Pisahkan daya dalam W, energi dalam J, dan fluks dalam W/m².",
            "misconceptionTag": "ht-m01-assumption-2"
          }
        ],
        "correctOptionId": "o1",
        "hint": "Tentukan arah positif dan batas sistem yang sama pada semua suku. Pisahkan daya dalam W, energi dalam J, dan fluks dalam W/m².",
        "explanation": "Daya tetap belum berarti tunak. Selisih 20 W menambah energi benda."
      },
      {
        "id": "ht-m01-error",
        "prompt": "Seorang teman menghapus suku penyimpanan hanya karena daya pemanas tidak berubah. Apa perbaikan pertama yang perlu kita lakukan?",
        "options": [
          {
            "id": "valid",
            "label": "Pertahankan $dE_{st}/dt=P_{in}-q_{out}$ sampai neraca menunjukkan nilainya nol.",
            "feedback": "Daya masuk tetap masih dapat menaikkan energi benda jika daya keluar lebih kecil."
          },
          {
            "id": "numbers",
            "label": "Hapus $dE_{st}/dt$ begitu $P_{in}$ tetap, meski $q_{out}$ berbeda.",
            "feedback": "Keadaan tunak memerlukan daya masuk dan keluar seimbang; daya tetap saja belum cukup.",
            "misconceptionTag": "ht-m01-model-error-1"
          },
          {
            "id": "round",
            "label": "Ganti suku penyimpanan dengan $P_{in}+q_{out}$.",
            "feedback": "Kalor keluar mengurangi energi tersimpan, sehingga tandanya harus negatif.",
            "misconceptionTag": "ht-m01-model-error-2"
          }
        ],
        "correctOptionId": "valid",
        "explanation": "Neraca memberi $dE_{st}/dt=P_{in}-q_{out}$. Jika hasilnya positif, energi benda naik. Suhu benda seragam naik sebesar $(P_{in}-q_{out})/(mc_p)$ per detik, dengan $m$ dan $c_p$ tetap.",
        "hint": "Bandingkan daya yang masuk dan keluar pada saat yang sama."
      }
    ],
    "guidedTasks": [
      {
        "id": "ht-m01-guided",
        "mode": "spot-the-error",
        "title": "Periksa langkah teman",
        "prompt": "Temukan keputusan pertama yang tidak sah, lalu jelaskan perbaikannya.",
        "workSample": "Seorang teman menghapus suku penyimpanan hanya karena daya pemanas tidak berubah.",
        "question": {
          "id": "ht-m01-error",
          "prompt": "Seorang teman menghapus suku penyimpanan hanya karena daya pemanas tidak berubah. Apa perbaikan pertama yang perlu kita lakukan?",
          "options": [
            {
              "id": "valid",
              "label": "Pertahankan $dE_{st}/dt=P_{in}-q_{out}$ sampai neraca menunjukkan nilainya nol.",
              "feedback": "Daya masuk tetap masih dapat menaikkan energi benda jika daya keluar lebih kecil."
            },
            {
              "id": "numbers",
              "label": "Hapus $dE_{st}/dt$ begitu $P_{in}$ tetap, meski $q_{out}$ berbeda.",
              "feedback": "Keadaan tunak memerlukan daya masuk dan keluar seimbang; daya tetap saja belum cukup.",
              "misconceptionTag": "ht-m01-model-error-1"
            },
            {
              "id": "round",
              "label": "Ganti suku penyimpanan dengan $P_{in}+q_{out}$.",
              "feedback": "Kalor keluar mengurangi energi tersimpan, sehingga tandanya harus negatif.",
              "misconceptionTag": "ht-m01-model-error-2"
            }
          ],
          "correctOptionId": "valid",
          "explanation": "Neraca memberi $dE_{st}/dt=P_{in}-q_{out}$. Jika hasilnya positif, energi benda naik. Suhu benda seragam naik sebesar $(P_{in}-q_{out})/(mc_p)$ per detik, dengan $m$ dan $c_p$ tetap.",
          "hint": "Bandingkan daya yang masuk dan keluar pada saat yang sama."
        }
      }
    ],
    "essayTasks": [
      {
        "id": "ht-m01-essay",
        "title": "Jelaskan alur tanpa menghitung ulang",
        "prompt": "Pemanas listrik menerima daya tetap. Apa yang menentukan apakah suhunya masih naik? Susun jawaban dengan KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, dan ANALYSIS. Gambar skema berlabel dan jelaskan keputusan yang paling rawan salah.",
        "sections": [
          "KNOWN",
          "FIND",
          "SCHEMATIC",
          "GIVEN DATA",
          "ENGINEERING MODELS",
          "ANALYSIS"
        ],
        "hints": [
          "Mulai dari besaran yang diketahui dan yang diminta.",
          "Tentukan arah positif dan batas sistem yang sama pada semua suku. Pisahkan daya dalam W, energi dalam J, dan fluks dalam W/m².",
          "Susun neraca, pilih hubungan bahan atau korelasi, lalu periksa hasil."
        ],
        "rubric": [
          {
            "id": "model",
            "label": "Model dan batas",
            "weight": 35,
            "fullCredit": "Tentukan arah positif dan batas sistem yang sama pada semua suku. Pisahkan daya dalam W, energi dalam J, dan fluks dalam W/m²."
          },
          {
            "id": "reasoning",
            "label": "Alur alasan",
            "weight": 40,
            "fullCredit": "Konduksi mengikuti $q_x=-kA\\,dT/dx$. Konveksi memakai $q=hA(T_s-T_\\infty)$. Untuk permukaan kecil opak abu-abu dalam lingkungan besar isotermal, $q_{rad}=\\varepsilon\\sigma A(T_s^4-T_{sur}^4)$. Gunakan kelvin pada pangkat empat. Ketiga jalur boleh bekerja bersamaan."
          },
          {
            "id": "check",
            "label": "Pemeriksaan hasil",
            "weight": 25,
            "fullCredit": "Saya dapat membedakan daya, fluks, dan energi tersimpan."
          }
        ],
        "verifiedOutline": "**KNOWN.** Pemanas listrik menerima daya tetap. Apa yang menentukan apakah suhunya masih naik?\n\n**FIND.** Saya dapat membedakan daya, fluks, dan energi tersimpan.\n\n**SCHEMATIC.** Gunakan skema konsep pada materi, lalu tandai batas dan arah perpindahan.\n\n**GIVEN DATA.** Pakai hanya data pada kasus. Nyatakan data tambahan yang masih dibutuhkan.\n\n**ENGINEERING MODELS.** Tentukan arah positif dan batas sistem yang sama pada semua suku. Pisahkan daya dalam W, energi dalam J, dan fluks dalam W/m².\n\n**ANALYSIS.** Konduksi mengikuti $q_x=-kA\\,dT/dx$. Konveksi memakai $q=hA(T_s-T_\\infty)$. Untuk permukaan kecil opak abu-abu dalam lingkungan besar isotermal, $q_{rad}=\\varepsilon\\sigma A(T_s^4-T_{sur}^4)$. Gunakan kelvin pada pangkat empat. Ketiga jalur boleh bekerja bersamaan.\n\nUntuk contoh ini, $dE_{st}/dt=100-80=20\\,\\mathrm W$. Jika benda seragam dengan $mc_p=400\\,\\mathrm{J/K}$, maka $dT/dt=20/400=0.05\\,\\mathrm{K/s}$. Nilai ini berlaku saat rugi panas masih 80 W.\n\n[MS3103_PindahPanasMassa-01-2024.pdf](https://drive.google.com/file/d/1mSlCMrvIbX9KFtY8jUklDWO2EHq75Brr/view)"
      }
    ]
  },
  {
    "id": "ht-m02-practice",
    "kind": "practice",
    "slug": "ht-m02-practice",
    "title": "Latih pilihan model",
    "difficulty": "menengah",
    "estimatedMinutes": 12,
    "tags": [
      "m02"
    ],
    "intro": "Jelaskan alasanmu sebelum membuka pembahasan. Rumus tersedia; fokus pada pilihan model dan syaratnya.",
    "questions": [
      {
        "id": "ht-m02-decision",
        "prompt": "Bola tunak membangkitkan kalor seragam. Suku mana yang boleh kita hapus?",
        "options": [
          {
            "id": "o1",
            "label": "Turunan suhu terhadap waktu.",
            "feedback": "Tunak menghilangkan perubahan waktu. Pembangkitan dan gradien ruang tetap menentukan suhu."
          },
          {
            "id": "o2",
            "label": "Pembangkitan kalor.",
            "feedback": "Periksa syarat model: Bentuk $k\\nabla^2T$ hanya berlaku untuk k yang tidak berubah terhadap posisi. Koordinat bola atau silinder mengubah bentuk turunan ruang.",
            "misconceptionTag": "ht-m02-assumption-1"
          },
          {
            "id": "o3",
            "label": "Semua turunan suhu.",
            "feedback": "Periksa syarat model: Bentuk $k\\nabla^2T$ hanya berlaku untuk k yang tidak berubah terhadap posisi. Koordinat bola atau silinder mengubah bentuk turunan ruang.",
            "misconceptionTag": "ht-m02-assumption-2"
          }
        ],
        "correctOptionId": "o1",
        "hint": "Bentuk $k\\nabla^2T$ hanya berlaku untuk k yang tidak berubah terhadap posisi. Koordinat bola atau silinder mengubah bentuk turunan ruang.",
        "explanation": "Tunak menghilangkan perubahan waktu. Pembangkitan dan gradien ruang tetap menentukan suhu."
      },
      {
        "id": "ht-m02-error",
        "prompt": "Seorang teman memakai d²T/dr²=0 pada bola tunak dengan pembangkitan kalor. Apa perbaikan pertama yang perlu kita lakukan?",
        "options": [
          {
            "id": "numbers",
            "label": "Gunakan $d^2T/dr^2+\\dot q_v/k=0$ tanpa faktor geometri bola.",
            "feedback": "Bentuk itu untuk dinding datar 1D. Luas bola bertambah sebagai $4\\pi r^2$.",
            "misconceptionTag": "ht-m02-model-error-1"
          },
          {
            "id": "round",
            "label": "Gunakan $r^{-2}d(r^2dT/dr)/dr=0$ karena bola sudah tunak.",
            "feedback": "Tunak menghapus suku waktu, bukan pembangkitan yang dinyatakan dalam soal.",
            "misconceptionTag": "ht-m02-model-error-2"
          },
          {
            "id": "valid",
            "label": "Gunakan $r^{-2}d(r^2dT/dr)/dr+\\dot q_v/k=0$ untuk $k$ tetap.",
            "feedback": "Persamaan ini mempertahankan luas yang berubah terhadap radius serta pembangkitan kalor."
          }
        ],
        "correctOptionId": "valid",
        "explanation": "Pada bola tunak dengan pembangkitan seragam, $k\\,r^{-2}d(r^2dT/dr)/dr+\\dot q_v=0$. Simetri memberi $dT/dr=0$ di pusat; suhu permukaan memberi syarat batas kedua. Profil hasilnya berbentuk kuadrat terhadap $r$.",
        "hint": "Terapkan neraca pada selubung bola yang tipis."
      }
    ],
    "guidedTasks": [
      {
        "id": "ht-m02-guided",
        "mode": "spot-the-error",
        "title": "Periksa langkah teman",
        "prompt": "Temukan keputusan pertama yang tidak sah, lalu jelaskan perbaikannya.",
        "workSample": "Seorang teman memakai d²T/dr²=0 pada bola tunak dengan pembangkitan kalor.",
        "question": {
          "id": "ht-m02-error",
          "prompt": "Seorang teman memakai d²T/dr²=0 pada bola tunak dengan pembangkitan kalor. Apa perbaikan pertama yang perlu kita lakukan?",
          "options": [
            {
              "id": "numbers",
              "label": "Gunakan $d^2T/dr^2+\\dot q_v/k=0$ tanpa faktor geometri bola.",
              "feedback": "Bentuk itu untuk dinding datar 1D. Luas bola bertambah sebagai $4\\pi r^2$.",
              "misconceptionTag": "ht-m02-model-error-1"
            },
            {
              "id": "round",
              "label": "Gunakan $r^{-2}d(r^2dT/dr)/dr=0$ karena bola sudah tunak.",
              "feedback": "Tunak menghapus suku waktu, bukan pembangkitan yang dinyatakan dalam soal.",
              "misconceptionTag": "ht-m02-model-error-2"
            },
            {
              "id": "valid",
              "label": "Gunakan $r^{-2}d(r^2dT/dr)/dr+\\dot q_v/k=0$ untuk $k$ tetap.",
              "feedback": "Persamaan ini mempertahankan luas yang berubah terhadap radius serta pembangkitan kalor."
            }
          ],
          "correctOptionId": "valid",
          "explanation": "Pada bola tunak dengan pembangkitan seragam, $k\\,r^{-2}d(r^2dT/dr)/dr+\\dot q_v=0$. Simetri memberi $dT/dr=0$ di pusat; suhu permukaan memberi syarat batas kedua. Profil hasilnya berbentuk kuadrat terhadap $r$.",
          "hint": "Terapkan neraca pada selubung bola yang tipis."
        }
      }
    ],
    "essayTasks": [
      {
        "id": "ht-m02-essay",
        "title": "Jelaskan alur tanpa menghitung ulang",
        "prompt": "Bola membangkitkan kalor di seluruh volumenya. Mengapa profil suhunya tidak linear? Susun jawaban dengan KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, dan ANALYSIS. Gambar skema berlabel dan jelaskan keputusan yang paling rawan salah.",
        "sections": [
          "KNOWN",
          "FIND",
          "SCHEMATIC",
          "GIVEN DATA",
          "ENGINEERING MODELS",
          "ANALYSIS"
        ],
        "hints": [
          "Mulai dari besaran yang diketahui dan yang diminta.",
          "Bentuk $k\\nabla^2T$ hanya berlaku untuk k yang tidak berubah terhadap posisi. Koordinat bola atau silinder mengubah bentuk turunan ruang.",
          "Susun neraca, pilih hubungan bahan atau korelasi, lalu periksa hasil."
        ],
        "rubric": [
          {
            "id": "model",
            "label": "Model dan batas",
            "weight": 35,
            "fullCredit": "Bentuk $k\\nabla^2T$ hanya berlaku untuk k yang tidak berubah terhadap posisi. Koordinat bola atau silinder mengubah bentuk turunan ruang."
          },
          {
            "id": "reasoning",
            "label": "Alur alasan",
            "weight": 40,
            "fullCredit": "Suhu tetap memberi $T=T_s$. Fluks tetap memberi $-k\\partial T/\\partial n=q_s^{\\prime\\prime}$. Konveksi memberi $-k\\partial T/\\partial n=h(T_s-T_\\infty)$. Pada bidang simetri, gradien normal nol. Soal tak tunak juga memerlukan suhu awal."
          },
          {
            "id": "check",
            "label": "Pemeriksaan hasil",
            "weight": 25,
            "fullCredit": "Saya dapat memilih koordinat, syarat batas, dan syarat awal."
          }
        ],
        "verifiedOutline": "**KNOWN.** Bola membangkitkan kalor di seluruh volumenya. Mengapa profil suhunya tidak linear?\n\n**FIND.** Saya dapat memilih koordinat, syarat batas, dan syarat awal.\n\n**SCHEMATIC.** Gunakan skema konsep pada materi, lalu tandai batas dan arah perpindahan.\n\n**GIVEN DATA.** Pakai hanya data pada kasus. Nyatakan data tambahan yang masih dibutuhkan.\n\n**ENGINEERING MODELS.** Bentuk $k\\nabla^2T$ hanya berlaku untuk k yang tidak berubah terhadap posisi. Koordinat bola atau silinder mengubah bentuk turunan ruang.\n\n**ANALYSIS.** Suhu tetap memberi $T=T_s$. Fluks tetap memberi $-k\\partial T/\\partial n=q_s^{\\prime\\prime}$. Konveksi memberi $-k\\partial T/\\partial n=h(T_s-T_\\infty)$. Pada bidang simetri, gradien normal nol. Soal tak tunak juga memerlukan suhu awal.\n\nUntuk bola dengan k tetap, integrasi neraca memberi $T(r)=T_s+\\dot q_v(R^2-r^2)/(6k)$. Dengan $R=0.05\\,\\mathrm m$, $\\dot q_v=10^5\\,\\mathrm{W/m^3}$, dan $k=10\\,\\mathrm{W/(mK)}$, pusat 4.17 K lebih panas dari permukaan. Angka ini contoh belajar.\n\n[MS3103_PindahPanasMassa-02-2024.pdf](https://drive.google.com/file/d/1iZwq7F3BhSnLhFCKE_Gm7meH3uBhe9pk/view)"
      }
    ]
  },
  {
    "id": "ht-m03-practice",
    "kind": "practice",
    "slug": "ht-m03-practice",
    "title": "Latih pilihan model",
    "difficulty": "menengah",
    "estimatedMinutes": 12,
    "tags": [
      "m03"
    ],
    "intro": "Jelaskan alasanmu sebelum membuka pembahasan. Rumus tersedia; fokus pada pilihan model dan syaratnya.",
    "questions": [
      {
        "id": "ht-m03-decision",
        "prompt": "Silinder tunak tanpa pembangkitan memiliki radius luar dua kali radius dalam. Bagaimana fluks luarnya?",
        "options": [
          {
            "id": "o1",
            "label": "Setengah fluks dalam karena luasnya dua kali.",
            "feedback": "Fluks membagi laju kalor dengan luas. Luas silinder sebanding dengan radius."
          },
          {
            "id": "o2",
            "label": "Sama karena q tetap.",
            "feedback": "Periksa syarat model: Jalur seri memiliki laju kalor sama. Jalur paralel memiliki beda suhu sama. Rumus tahanan sederhana tidak langsung mencakup pembangkitan internal.",
            "misconceptionTag": "ht-m03-assumption-1"
          },
          {
            "id": "o3",
            "label": "Dua kali fluks dalam.",
            "feedback": "Periksa syarat model: Jalur seri memiliki laju kalor sama. Jalur paralel memiliki beda suhu sama. Rumus tahanan sederhana tidak langsung mencakup pembangkitan internal.",
            "misconceptionTag": "ht-m03-assumption-2"
          }
        ],
        "correctOptionId": "o1",
        "hint": "Jalur seri memiliki laju kalor sama. Jalur paralel memiliki beda suhu sama. Rumus tahanan sederhana tidak langsung mencakup pembangkitan internal.",
        "explanation": "Fluks membagi laju kalor dengan luas. Luas silinder sebanding dengan radius."
      },
      {
        "id": "ht-m03-error",
        "prompt": "Seorang teman menjumlahkan tahanan lapisan paralel seperti lapisan seri. Apa perbaikan pertama yang perlu kita lakukan?",
        "options": [
          {
            "id": "round",
            "label": "Gunakan $R_{eq}=(R_1+R_2)/2$ karena ada dua jalur.",
            "feedback": "Rata-rata aritmetika tidak memenuhi penjumlahan laju kalor kedua jalur.",
            "misconceptionTag": "ht-m03-model-error-2"
          },
          {
            "id": "valid",
            "label": "Gunakan $1/R_{eq}=1/R_1+1/R_2$ karena kedua jalur memiliki beda suhu yang sama.",
            "feedback": "Kalor terbagi di kedua jalur: $q=q_1+q_2=\\Delta T(1/R_1+1/R_2)$."
          },
          {
            "id": "numbers",
            "label": "Gunakan $R_{eq}=R_1+R_2$ karena kalor tetap harus melewati bahan.",
            "feedback": "Penjumlahan tahanan berlaku bila kalor melewati kedua tahanan secara berurutan.",
            "misconceptionTag": "ht-m03-model-error-1"
          }
        ],
        "correctOptionId": "valid",
        "explanation": "Dua tahanan paralel berbagi titik suhu ujung. Karena $q_j=\\Delta T/R_j$ dan $q=q_1+q_2$, tahanan setara memenuhi $1/R_{eq}=1/R_1+1/R_2$. Untuk tahanan positif, $R_{eq}$ lebih kecil daripada masing-masing tahanan.",
        "hint": "Periksa besaran yang sama di kedua jalur: laju kalor atau beda suhu."
      }
    ],
    "guidedTasks": [
      {
        "id": "ht-m03-guided",
        "mode": "spot-the-error",
        "title": "Periksa langkah teman",
        "prompt": "Temukan keputusan pertama yang tidak sah, lalu jelaskan perbaikannya.",
        "workSample": "Seorang teman menjumlahkan tahanan lapisan paralel seperti lapisan seri.",
        "question": {
          "id": "ht-m03-error",
          "prompt": "Seorang teman menjumlahkan tahanan lapisan paralel seperti lapisan seri. Apa perbaikan pertama yang perlu kita lakukan?",
          "options": [
            {
              "id": "round",
              "label": "Gunakan $R_{eq}=(R_1+R_2)/2$ karena ada dua jalur.",
              "feedback": "Rata-rata aritmetika tidak memenuhi penjumlahan laju kalor kedua jalur.",
              "misconceptionTag": "ht-m03-model-error-2"
            },
            {
              "id": "valid",
              "label": "Gunakan $1/R_{eq}=1/R_1+1/R_2$ karena kedua jalur memiliki beda suhu yang sama.",
              "feedback": "Kalor terbagi di kedua jalur: $q=q_1+q_2=\\Delta T(1/R_1+1/R_2)$."
            },
            {
              "id": "numbers",
              "label": "Gunakan $R_{eq}=R_1+R_2$ karena kalor tetap harus melewati bahan.",
              "feedback": "Penjumlahan tahanan berlaku bila kalor melewati kedua tahanan secara berurutan.",
              "misconceptionTag": "ht-m03-model-error-1"
            }
          ],
          "correctOptionId": "valid",
          "explanation": "Dua tahanan paralel berbagi titik suhu ujung. Karena $q_j=\\Delta T/R_j$ dan $q=q_1+q_2$, tahanan setara memenuhi $1/R_{eq}=1/R_1+1/R_2$. Untuk tahanan positif, $R_{eq}$ lebih kecil daripada masing-masing tahanan.",
          "hint": "Periksa besaran yang sama di kedua jalur: laju kalor atau beda suhu."
        }
      }
    ],
    "essayTasks": [
      {
        "id": "ht-m03-essay",
        "title": "Jelaskan alur tanpa menghitung ulang",
        "prompt": "Kalor melewati beberapa lapisan dan dua permukaan berkonveksi. Luas mana yang masuk tiap tahanan? Susun jawaban dengan KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, dan ANALYSIS. Gambar skema berlabel dan jelaskan keputusan yang paling rawan salah.",
        "sections": [
          "KNOWN",
          "FIND",
          "SCHEMATIC",
          "GIVEN DATA",
          "ENGINEERING MODELS",
          "ANALYSIS"
        ],
        "hints": [
          "Mulai dari besaran yang diketahui dan yang diminta.",
          "Jalur seri memiliki laju kalor sama. Jalur paralel memiliki beda suhu sama. Rumus tahanan sederhana tidak langsung mencakup pembangkitan internal.",
          "Susun neraca, pilih hubungan bahan atau korelasi, lalu periksa hasil."
        ],
        "rubric": [
          {
            "id": "model",
            "label": "Model dan batas",
            "weight": 35,
            "fullCredit": "Jalur seri memiliki laju kalor sama. Jalur paralel memiliki beda suhu sama. Rumus tahanan sederhana tidak langsung mencakup pembangkitan internal."
          },
          {
            "id": "reasoning",
            "label": "Alur alasan",
            "weight": 40,
            "fullCredit": "Pada silinder, luas $2\\pi rL$ berubah terhadap radius. Jadi, q tetap tetapi $q^{\\prime\\prime}=q/(2\\pi rL)$ berubah. Pada bola, $R=(1/r_i-1/r_o)/(4\\pi k)$. Dengan pembangkitan, pakai neraca lokal untuk mengetahui perubahan q terhadap posisi."
          },
          {
            "id": "check",
            "label": "Pemeriksaan hasil",
            "weight": 25,
            "fullCredit": "Saya dapat memilih luas dan geometri untuk setiap tahanan."
          }
        ],
        "verifiedOutline": "**KNOWN.** Kalor melewati beberapa lapisan dan dua permukaan berkonveksi. Luas mana yang masuk tiap tahanan?\n\n**FIND.** Saya dapat memilih luas dan geometri untuk setiap tahanan.\n\n**SCHEMATIC.** Gunakan skema konsep pada materi, lalu tandai batas dan arah perpindahan.\n\n**GIVEN DATA.** Pakai hanya data pada kasus. Nyatakan data tambahan yang masih dibutuhkan.\n\n**ENGINEERING MODELS.** Jalur seri memiliki laju kalor sama. Jalur paralel memiliki beda suhu sama. Rumus tahanan sederhana tidak langsung mencakup pembangkitan internal.\n\n**ANALYSIS.** Pada silinder, luas $2\\pi rL$ berubah terhadap radius. Jadi, q tetap tetapi $q^{\\prime\\prime}=q/(2\\pi rL)$ berubah. Pada bola, $R=(1/r_i-1/r_o)/(4\\pi k)$. Dengan pembangkitan, pakai neraca lokal untuk mengetahui perubahan q terhadap posisi.\n\nDinding contoh memiliki $L=0.1\\,\\mathrm m$, $k=0.5\\,\\mathrm{W/(mK)}$, $A=2\\,\\mathrm{m^2}$, dan beda suhu 30 K. Tahanannya $0.1/(0.5\\times2)=0.1\\,\\mathrm{K/W}$. Jadi $q=300\\,\\mathrm W$ dan $q^{\\prime\\prime}=150\\,\\mathrm{W/m^2}$.\n\n[MS3103_PindahPanasMassa-03-2024.pdf](https://drive.google.com/file/d/1x9U7vk7bppXVYTHDQwgng8oFso4-jcFk/view)"
      }
    ]
  },
  {
    "id": "ht-m04-practice",
    "kind": "practice",
    "slug": "ht-m04-practice",
    "title": "Latih pilihan model",
    "difficulty": "menengah",
    "estimatedMinutes": 12,
    "tags": [
      "m04"
    ],
    "intro": "Jelaskan alasanmu sebelum membuka pembahasan. Rumus tersedia; fokus pada pilihan model dan syaratnya.",
    "questions": [
      {
        "id": "ht-m04-decision",
        "prompt": "Kawat berdaya tetap mendapat insulasi tambahan di bawah radius kritis. Apa yang berubah?",
        "options": [
          {
            "id": "o1",
            "label": "Suhu kawat turun, sedangkan daya kalor tunak tetap.",
            "feedback": "Neraca menetapkan q sama dengan daya listrik. Perubahan tahanan mengubah beda suhu yang diperlukan."
          },
          {
            "id": "o2",
            "label": "Daya kalor tunak harus naik.",
            "feedback": "Periksa syarat model: Hasil ini memakai k dan h tetap serta konveksi di permukaan luar. Radius kritis bukan tebal insulasi.",
            "misconceptionTag": "ht-m04-assumption-1"
          },
          {
            "id": "o3",
            "label": "Suhu kawat selalu naik.",
            "feedback": "Periksa syarat model: Hasil ini memakai k dan h tetap serta konveksi di permukaan luar. Radius kritis bukan tebal insulasi.",
            "misconceptionTag": "ht-m04-assumption-2"
          }
        ],
        "correctOptionId": "o1",
        "hint": "Hasil ini memakai k dan h tetap serta konveksi di permukaan luar. Radius kritis bukan tebal insulasi.",
        "explanation": "Neraca menetapkan q sama dengan daya listrik. Perubahan tahanan mengubah beda suhu yang diperlukan."
      },
      {
        "id": "ht-m04-error",
        "prompt": "Seorang teman menyamakan radius kritis dengan tebal plastik lalu mengabaikan radius logam. Apa perbaikan pertama yang perlu kita lakukan?",
        "options": [
          {
            "id": "valid",
            "label": "Hitung tebal kritis $t_{cr}=k/h-r_i$ bila $r_i<k/h$.",
            "feedback": "Radius luar adalah $r_o=r_i+t$, sehingga tebal sama dengan selisih radius."
          },
          {
            "id": "numbers",
            "label": "Pakai tebal kritis $t_{cr}=k/h$ tanpa radius logam.",
            "feedback": "$k/h$ diukur dari sumbu silinder, sedangkan tebal diukur dari permukaan logam.",
            "misconceptionTag": "ht-m04-model-error-1"
          },
          {
            "id": "round",
            "label": "Tambahkan radius logam: $t_{cr}=k/h+r_i$.",
            "feedback": "Penambahan radius logam justru memberi radius luar yang melebihi nilai kritis.",
            "misconceptionTag": "ht-m04-model-error-2"
          }
        ],
        "correctOptionId": "valid",
        "explanation": "Untuk silinder dengan $k$ dan $h$ tetap, $r_{cr}=k/h$ adalah radius luar saat tahanan total minimum. Maka $t_{cr}=r_{cr}-r_i$. Jika $r_i\\ge r_{cr}$, tidak ada tebal kritis positif; setiap tambahan insulasi menaikkan tahanan.",
        "hint": "Tulis hubungan radius luar, radius logam, dan tebal plastik."
      }
    ],
    "guidedTasks": [
      {
        "id": "ht-m04-guided",
        "mode": "spot-the-error",
        "title": "Periksa langkah teman",
        "prompt": "Temukan keputusan pertama yang tidak sah, lalu jelaskan perbaikannya.",
        "workSample": "Seorang teman menyamakan radius kritis dengan tebal plastik lalu mengabaikan radius logam.",
        "question": {
          "id": "ht-m04-error",
          "prompt": "Seorang teman menyamakan radius kritis dengan tebal plastik lalu mengabaikan radius logam. Apa perbaikan pertama yang perlu kita lakukan?",
          "options": [
            {
              "id": "valid",
              "label": "Hitung tebal kritis $t_{cr}=k/h-r_i$ bila $r_i<k/h$.",
              "feedback": "Radius luar adalah $r_o=r_i+t$, sehingga tebal sama dengan selisih radius."
            },
            {
              "id": "numbers",
              "label": "Pakai tebal kritis $t_{cr}=k/h$ tanpa radius logam.",
              "feedback": "$k/h$ diukur dari sumbu silinder, sedangkan tebal diukur dari permukaan logam.",
              "misconceptionTag": "ht-m04-model-error-1"
            },
            {
              "id": "round",
              "label": "Tambahkan radius logam: $t_{cr}=k/h+r_i$.",
              "feedback": "Penambahan radius logam justru memberi radius luar yang melebihi nilai kritis.",
              "misconceptionTag": "ht-m04-model-error-2"
            }
          ],
          "correctOptionId": "valid",
          "explanation": "Untuk silinder dengan $k$ dan $h$ tetap, $r_{cr}=k/h$ adalah radius luar saat tahanan total minimum. Maka $t_{cr}=r_{cr}-r_i$. Jika $r_i\\ge r_{cr}$, tidak ada tebal kritis positif; setiap tambahan insulasi menaikkan tahanan.",
          "hint": "Tulis hubungan radius luar, radius logam, dan tebal plastik."
        }
      }
    ],
    "essayTasks": [
      {
        "id": "ht-m04-essay",
        "title": "Jelaskan alur tanpa menghitung ulang",
        "prompt": "Mengapa penambahan plastik dapat menurunkan suhu kawat berdaya tetap? Susun jawaban dengan KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, dan ANALYSIS. Gambar skema berlabel dan jelaskan keputusan yang paling rawan salah.",
        "sections": [
          "KNOWN",
          "FIND",
          "SCHEMATIC",
          "GIVEN DATA",
          "ENGINEERING MODELS",
          "ANALYSIS"
        ],
        "hints": [
          "Mulai dari besaran yang diketahui dan yang diminta.",
          "Hasil ini memakai k dan h tetap serta konveksi di permukaan luar. Radius kritis bukan tebal insulasi.",
          "Susun neraca, pilih hubungan bahan atau korelasi, lalu periksa hasil."
        ],
        "rubric": [
          {
            "id": "model",
            "label": "Model dan batas",
            "weight": 35,
            "fullCredit": "Hasil ini memakai k dan h tetap serta konveksi di permukaan luar. Radius kritis bukan tebal insulasi."
          },
          {
            "id": "reasoning",
            "label": "Alur alasan",
            "weight": 40,
            "fullCredit": "Sirip menerima kalor dari pangkal lalu melepasnya sepanjang permukaan. Untuk penampang tetap, $m=\\sqrt{hP/(kA_c)}$. Ujung adiabatik memberi $q_f=\\sqrt{hPkA_c}\\,(T_b-T_\\infty)\\tanh(mL)$. Efisiensi membandingkan kalor nyata dengan kalor jika seluruh sirip bersuhu pangkal."
          },
          {
            "id": "check",
            "label": "Pemeriksaan hasil",
            "weight": 25,
            "fullCredit": "Saya membedakan suhu tetap, daya tetap, radius, dan tebal."
          }
        ],
        "verifiedOutline": "**KNOWN.** Mengapa penambahan plastik dapat menurunkan suhu kawat berdaya tetap?\n\n**FIND.** Saya membedakan suhu tetap, daya tetap, radius, dan tebal.\n\n**SCHEMATIC.** Gunakan skema konsep pada materi, lalu tandai batas dan arah perpindahan.\n\n**GIVEN DATA.** Pakai hanya data pada kasus. Nyatakan data tambahan yang masih dibutuhkan.\n\n**ENGINEERING MODELS.** Hasil ini memakai k dan h tetap serta konveksi di permukaan luar. Radius kritis bukan tebal insulasi.\n\n**ANALYSIS.** Sirip menerima kalor dari pangkal lalu melepasnya sepanjang permukaan. Untuk penampang tetap, $m=\\sqrt{hP/(kA_c)}$. Ujung adiabatik memberi $q_f=\\sqrt{hPkA_c}\\,(T_b-T_\\infty)\\tanh(mL)$. Efisiensi membandingkan kalor nyata dengan kalor jika seluruh sirip bersuhu pangkal.\n\nDengan $k=0.15\\,\\mathrm{W/(mK)}$ dan $h=24\\,\\mathrm{W/(m^2K)}$, $r_{cr}=6.25\\,\\mathrm{mm}$. Kawat berjari-jari 1 mm mencapai radius itu saat tebal insulasi 5.25 mm. Kita mengurangkan radius awal, bukan memakai 6.25 mm sebagai tebal.\n\n[MS3103_PindahPanasMassa-04-2024.pdf](https://drive.google.com/file/d/16d3073PhC1jmYB1yg-hmPnDdY7aWtiyP/view)"
      }
    ]
  },
  {
    "id": "ht-m05-practice",
    "kind": "practice",
    "slug": "ht-m05-practice",
    "title": "Latih pilihan model",
    "difficulty": "menengah",
    "estimatedMinutes": 12,
    "tags": [
      "m05"
    ],
    "intro": "Jelaskan alasanmu sebelum membuka pembahasan. Rumus tersedia; fokus pada pilihan model dan syaratnya.",
    "questions": [
      {
        "id": "ht-m05-decision",
        "prompt": "Pada konduksi tunak 2D dengan k tetap dan kisi persegi seragam, suhu empat tetangga titik interior adalah 100, 80, 60, dan 40°C. Tanpa pembangkitan, berapa suhu titik itu?",
        "options": [
          {
            "id": "o1",
            "label": "Ambil rata-rata 70°C jika kisi seragam dan tanpa pembangkitan.",
            "feedback": "Empat konduktansi sama membuat suhu titik sama dengan rata-rata tetangganya. Kondisi batas dapat mengubah bobot."
          },
          {
            "id": "o2",
            "label": "Pilih suhu tertinggi agar neraca aman.",
            "feedback": "Periksa syarat model: S bersatuan meter pada bentuk q=kSΔT. Tabel faktor bentuk memiliki batas rasio geometri dan kondisi permukaan.",
            "misconceptionTag": "ht-m05-assumption-1"
          },
          {
            "id": "o3",
            "label": "Pakai rata-rata ini untuk semua titik batas juga.",
            "feedback": "Periksa syarat model: S bersatuan meter pada bentuk q=kSΔT. Tabel faktor bentuk memiliki batas rasio geometri dan kondisi permukaan.",
            "misconceptionTag": "ht-m05-assumption-2"
          }
        ],
        "correctOptionId": "o1",
        "hint": "S bersatuan meter pada bentuk q=kSΔT. Tabel faktor bentuk memiliki batas rasio geometri dan kondisi permukaan.",
        "explanation": "Empat konduktansi sama membuat suhu titik sama dengan rata-rata tetangganya. Kondisi batas dapat mengubah bobot."
      },
      {
        "id": "ht-m05-error",
        "prompt": "Seorang teman memakai faktor bentuk pipa dalam tanah untuk pipa di selubung persegi. Apa perbaikan pertama yang perlu kita lakukan?",
        "options": [
          {
            "id": "numbers",
            "label": "Pertahankan faktor bentuk pipa tertanam karena penampang pipanya tetap bulat.",
            "feedback": "Batas tanah yang luas berbeda dari empat sisi selubung persegi.",
            "misconceptionTag": "ht-m05-model-error-1"
          },
          {
            "id": "round",
            "label": "Ganti faktor bentuk dengan luas permukaan luar persegi.",
            "feedback": "Faktor bentuk $S$ pada $q=kS\\Delta T$ bersatuan meter, bukan meter persegi.",
            "misconceptionTag": "ht-m05-model-error-2"
          },
          {
            "id": "valid",
            "label": "Pilih faktor bentuk silinder dalam persegi, lalu uji rasio ukuran dan suhu batasnya.",
            "feedback": "Faktor bentuk bergantung pada kedua batas, bukan hanya bentuk pipa."
          }
        ],
        "correctOptionId": "valid",
        "explanation": "Pipa dalam persegi dan pipa dalam tanah memiliki jalur konduksi yang berbeda. Gunakan entri tabel yang sesuai beserta batas rasio dimensinya. Jika sisi luar berkonveksi, nyatakan pendekatan suhu luar seragam sebelum menggabungkan $1/(kS)$ dengan tahanan konveksi.",
        "hint": "Bandingkan bentuk serta kondisi kedua permukaan pada gambar dengan tabel."
      }
    ],
    "guidedTasks": [
      {
        "id": "ht-m05-guided",
        "mode": "spot-the-error",
        "title": "Periksa langkah teman",
        "prompt": "Temukan keputusan pertama yang tidak sah, lalu jelaskan perbaikannya.",
        "workSample": "Seorang teman memakai faktor bentuk pipa dalam tanah untuk pipa di selubung persegi.",
        "question": {
          "id": "ht-m05-error",
          "prompt": "Seorang teman memakai faktor bentuk pipa dalam tanah untuk pipa di selubung persegi. Apa perbaikan pertama yang perlu kita lakukan?",
          "options": [
            {
              "id": "numbers",
              "label": "Pertahankan faktor bentuk pipa tertanam karena penampang pipanya tetap bulat.",
              "feedback": "Batas tanah yang luas berbeda dari empat sisi selubung persegi.",
              "misconceptionTag": "ht-m05-model-error-1"
            },
            {
              "id": "round",
              "label": "Ganti faktor bentuk dengan luas permukaan luar persegi.",
              "feedback": "Faktor bentuk $S$ pada $q=kS\\Delta T$ bersatuan meter, bukan meter persegi.",
              "misconceptionTag": "ht-m05-model-error-2"
            },
            {
              "id": "valid",
              "label": "Pilih faktor bentuk silinder dalam persegi, lalu uji rasio ukuran dan suhu batasnya.",
              "feedback": "Faktor bentuk bergantung pada kedua batas, bukan hanya bentuk pipa."
            }
          ],
          "correctOptionId": "valid",
          "explanation": "Pipa dalam persegi dan pipa dalam tanah memiliki jalur konduksi yang berbeda. Gunakan entri tabel yang sesuai beserta batas rasio dimensinya. Jika sisi luar berkonveksi, nyatakan pendekatan suhu luar seragam sebelum menggabungkan $1/(kS)$ dengan tahanan konveksi.",
          "hint": "Bandingkan bentuk serta kondisi kedua permukaan pada gambar dengan tabel."
        }
      }
    ],
    "essayTasks": [
      {
        "id": "ht-m05-essay",
        "title": "Jelaskan alur tanpa menghitung ulang",
        "prompt": "Pipa bulat berada dalam selubung persegi. Mengapa tahanan dinding datar saja tidak cukup? Susun jawaban dengan KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, dan ANALYSIS. Gambar skema berlabel dan jelaskan keputusan yang paling rawan salah.",
        "sections": [
          "KNOWN",
          "FIND",
          "SCHEMATIC",
          "GIVEN DATA",
          "ENGINEERING MODELS",
          "ANALYSIS"
        ],
        "hints": [
          "Mulai dari besaran yang diketahui dan yang diminta.",
          "S bersatuan meter pada bentuk q=kSΔT. Tabel faktor bentuk memiliki batas rasio geometri dan kondisi permukaan.",
          "Susun neraca, pilih hubungan bahan atau korelasi, lalu periksa hasil."
        ],
        "rubric": [
          {
            "id": "model",
            "label": "Model dan batas",
            "weight": 35,
            "fullCredit": "S bersatuan meter pada bentuk q=kSΔT. Tabel faktor bentuk memiliki batas rasio geometri dan kondisi permukaan."
          },
          {
            "id": "reasoning",
            "label": "Alur alasan",
            "weight": 40,
            "fullCredit": "Untuk kisi persegi, k tetap, tanpa pembangkitan, dan keadaan tunak, $T_P=(T_E+T_W+T_N+T_S)/4$. Rumus ini berlaku untuk titik interior. Titik di permukaan konveksi memerlukan suku h dan luas yang tepat. Periksa juga jumlah kalor yang masuk dan keluar seluruh benda."
          },
          {
            "id": "check",
            "label": "Pemeriksaan hasil",
            "weight": 25,
            "fullCredit": "Saya memeriksa geometri dan syarat batas sebelum memilih faktor bentuk."
          }
        ],
        "verifiedOutline": "**KNOWN.** Pipa bulat berada dalam selubung persegi. Mengapa tahanan dinding datar saja tidak cukup?\n\n**FIND.** Saya memeriksa geometri dan syarat batas sebelum memilih faktor bentuk.\n\n**SCHEMATIC.** Gunakan skema konsep pada materi, lalu tandai batas dan arah perpindahan.\n\n**GIVEN DATA.** Pakai hanya data pada kasus. Nyatakan data tambahan yang masih dibutuhkan.\n\n**ENGINEERING MODELS.** S bersatuan meter pada bentuk q=kSΔT. Tabel faktor bentuk memiliki batas rasio geometri dan kondisi permukaan.\n\n**ANALYSIS.** Untuk kisi persegi, k tetap, tanpa pembangkitan, dan keadaan tunak, $T_P=(T_E+T_W+T_N+T_S)/4$. Rumus ini berlaku untuk titik interior. Titik di permukaan konveksi memerlukan suku h dan luas yang tepat. Periksa juga jumlah kalor yang masuk dan keluar seluruh benda.\n\nJika $S=2\\,\\mathrm m$, $k=1.5\\,\\mathrm{W/(mK)}$, dan $T_1-T_2=40\\,\\mathrm K$, maka $q=120\\,\\mathrm W$. Tahanannya $1/(1.5\\times2)=0.333\\,\\mathrm{K/W}$. Contoh ini hanya berlaku setelah geometri memenuhi tabel S.\n\n[MS3103_PindahPanasMassa-05-2024.pdf](https://drive.google.com/file/d/1PrWuTVlgRhEeH-7ZWymMKLNeOxDTcmkM/view)"
      }
    ]
  },
  {
    "id": "ht-m06-practice",
    "kind": "practice",
    "slug": "ht-m06-practice",
    "title": "Latih pilihan model",
    "difficulty": "menengah",
    "estimatedMinutes": 12,
    "tags": [
      "m06"
    ],
    "intro": "Jelaskan alasanmu sebelum membuka pembahasan. Rumus tersedia; fokus pada pilihan model dan syaratnya.",
    "questions": [
      {
        "id": "ht-m06-decision",
        "prompt": "Dua benda memiliki suhu awal sama, tetapi Bi=0.01 dan Bi=2. Apa pilihan yang tepat?",
        "options": [
          {
            "id": "o1",
            "label": "Pakai lumped untuk Bi=0.01 dan periksa profil ruang untuk Bi=2.",
            "feedback": "Suhu awal seragam tidak menjamin suhu tetap seragam selama pemanasan."
          },
          {
            "id": "o2",
            "label": "Pakai lumped untuk keduanya karena awalnya seragam.",
            "feedback": "Periksa syarat model: Gunakan pendekatan lumped saat Bi<0.1. Rumus eksponensial ini menganggap sifat, h, dan suhu lingkungan tetap serta tanpa pembangkitan.",
            "misconceptionTag": "ht-m06-assumption-1"
          },
          {
            "id": "o3",
            "label": "Pakai Bi yang lebih kecil sebagai waktu.",
            "feedback": "Periksa syarat model: Gunakan pendekatan lumped saat Bi<0.1. Rumus eksponensial ini menganggap sifat, h, dan suhu lingkungan tetap serta tanpa pembangkitan.",
            "misconceptionTag": "ht-m06-assumption-2"
          }
        ],
        "correctOptionId": "o1",
        "hint": "Gunakan pendekatan lumped saat Bi<0.1. Rumus eksponensial ini menganggap sifat, h, dan suhu lingkungan tetap serta tanpa pembangkitan.",
        "explanation": "Suhu awal seragam tidak menjamin suhu tetap seragam selama pemanasan."
      },
      {
        "id": "ht-m06-error",
        "prompt": "Seorang teman memakai radius bola sebagai Lc untuk uji lumped, padahal V/As=R/3. Apa perbaikan pertama yang perlu kita lakukan?",
        "options": [
          {
            "id": "round",
            "label": "Pakai $Bi=3hR/k$ karena luas bola tiga kali lebih penting.",
            "feedback": "Perbandingan volume dan luas memberi $R/3$, bukan $3R$.",
            "misconceptionTag": "ht-m06-model-error-2"
          },
          {
            "id": "valid",
            "label": "Hitung ulang $Bi=h(R/3)/k$ untuk uji kapasitas terkumpul.",
            "feedback": "Untuk bola, $V/A_s=(4\\pi R^3/3)/(4\\pi R^2)=R/3$."
          },
          {
            "id": "numbers",
            "label": "Pakai $Bi=hR/k$ dan tetap bandingkan dengan kriteria $Bi<0.1$ yang berbasis $V/A_s$.",
            "feedback": "$hR/k$ adalah definisi berbasis radius pada solusi ruang; nilainya tiga kali Bi berbasis $V/A_s$.",
            "misconceptionTag": "ht-m06-model-error-1"
          }
        ],
        "correctOptionId": "valid",
        "explanation": "Uji kapasitas terkumpul memakai $L_c=V/A_s=R/3$. Jadi $Bi=hR/(3k)$. Definisi berbasis radius tetap berguna pada solusi bola yang memuat profil ruang, tetapi jangan mencampur panjang acuan dan batas keabsahannya.",
        "hint": "Hitung $V/A_s$ sebelum memasukkan panjang ke Bi."
      }
    ],
    "guidedTasks": [
      {
        "id": "ht-m06-guided",
        "mode": "spot-the-error",
        "title": "Periksa langkah teman",
        "prompt": "Temukan keputusan pertama yang tidak sah, lalu jelaskan perbaikannya.",
        "workSample": "Seorang teman memakai radius bola sebagai Lc untuk uji lumped, padahal V/As=R/3.",
        "question": {
          "id": "ht-m06-error",
          "prompt": "Seorang teman memakai radius bola sebagai Lc untuk uji lumped, padahal V/As=R/3. Apa perbaikan pertama yang perlu kita lakukan?",
          "options": [
            {
              "id": "round",
              "label": "Pakai $Bi=3hR/k$ karena luas bola tiga kali lebih penting.",
              "feedback": "Perbandingan volume dan luas memberi $R/3$, bukan $3R$.",
              "misconceptionTag": "ht-m06-model-error-2"
            },
            {
              "id": "valid",
              "label": "Hitung ulang $Bi=h(R/3)/k$ untuk uji kapasitas terkumpul.",
              "feedback": "Untuk bola, $V/A_s=(4\\pi R^3/3)/(4\\pi R^2)=R/3$."
            },
            {
              "id": "numbers",
              "label": "Pakai $Bi=hR/k$ dan tetap bandingkan dengan kriteria $Bi<0.1$ yang berbasis $V/A_s$.",
              "feedback": "$hR/k$ adalah definisi berbasis radius pada solusi ruang; nilainya tiga kali Bi berbasis $V/A_s$.",
              "misconceptionTag": "ht-m06-model-error-1"
            }
          ],
          "correctOptionId": "valid",
          "explanation": "Uji kapasitas terkumpul memakai $L_c=V/A_s=R/3$. Jadi $Bi=hR/(3k)$. Definisi berbasis radius tetap berguna pada solusi bola yang memuat profil ruang, tetapi jangan mencampur panjang acuan dan batas keabsahannya.",
          "hint": "Hitung $V/A_s$ sebelum memasukkan panjang ke Bi."
        }
      }
    ],
    "essayTasks": [
      {
        "id": "ht-m06-essay",
        "title": "Jelaskan alur tanpa menghitung ulang",
        "prompt": "Bola tembaga masuk ke udara panas. Bolehkah satu suhu mewakili seluruh bola? Susun jawaban dengan KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, dan ANALYSIS. Gambar skema berlabel dan jelaskan keputusan yang paling rawan salah.",
        "sections": [
          "KNOWN",
          "FIND",
          "SCHEMATIC",
          "GIVEN DATA",
          "ENGINEERING MODELS",
          "ANALYSIS"
        ],
        "hints": [
          "Mulai dari besaran yang diketahui dan yang diminta.",
          "Gunakan pendekatan lumped saat Bi<0.1. Rumus eksponensial ini menganggap sifat, h, dan suhu lingkungan tetap serta tanpa pembangkitan.",
          "Susun neraca, pilih hubungan bahan atau korelasi, lalu periksa hasil."
        ],
        "rubric": [
          {
            "id": "model",
            "label": "Model dan batas",
            "weight": 35,
            "fullCredit": "Gunakan pendekatan lumped saat Bi<0.1. Rumus eksponensial ini menganggap sifat, h, dan suhu lingkungan tetap serta tanpa pembangkitan."
          },
          {
            "id": "reasoning",
            "label": "Alur alasan",
            "weight": 40,
            "fullCredit": "Untuk Bi yang besar, gunakan solusi ruang dan waktu. **Bilangan Fourier** $Fo=\\alpha t/L^2$ mengukur waktu relatif terhadap difusi. Panjang L pada solusi dinding atau bola tidak selalu sama dengan $V/A_s$. Untuk dinding, deret satu suku biasanya dipakai setelah $Fo>0.2$."
          },
          {
            "id": "check",
            "label": "Pemeriksaan hasil",
            "weight": 25,
            "fullCredit": "Saya memakai panjang yang sesuai untuk Bi dan Fo."
          }
        ],
        "verifiedOutline": "**KNOWN.** Bola tembaga masuk ke udara panas. Bolehkah satu suhu mewakili seluruh bola?\n\n**FIND.** Saya memakai panjang yang sesuai untuk Bi dan Fo.\n\n**SCHEMATIC.** Gunakan skema konsep pada materi, lalu tandai batas dan arah perpindahan.\n\n**GIVEN DATA.** Pakai hanya data pada kasus. Nyatakan data tambahan yang masih dibutuhkan.\n\n**ENGINEERING MODELS.** Gunakan pendekatan lumped saat Bi<0.1. Rumus eksponensial ini menganggap sifat, h, dan suhu lingkungan tetap serta tanpa pembangkitan.\n\n**ANALYSIS.** Untuk Bi yang besar, gunakan solusi ruang dan waktu. **Bilangan Fourier** $Fo=\\alpha t/L^2$ mengukur waktu relatif terhadap difusi. Panjang L pada solusi dinding atau bola tidak selalu sama dengan $V/A_s$. Untuk dinding, deret satu suku biasanya dipakai setelah $Fo>0.2$.\n\nPada $t=\\tau$, sisa beda suhu adalah $e^{-1}=0.368$ dari awal. Jika $T_i=20^\\circ\\mathrm C$ dan $T_\\infty=100^\\circ\\mathrm C$, suhu menjadi $100+(20-100)(0.368)=70.6^\\circ\\mathrm C$.\n\n[MS3103_PindahPanasMassa-06-2024.pdf](https://drive.google.com/file/d/1esQc3T0ogicDwGX8-Rb8GHkr-FK8QrYe/view)"
      }
    ]
  },
  {
    "id": "ht-m07-practice",
    "kind": "practice",
    "slug": "ht-m07-practice",
    "title": "Latih pilihan model",
    "difficulty": "menengah",
    "estimatedMinutes": 12,
    "tags": [
      "m07"
    ],
    "intro": "Jelaskan alasanmu sebelum membuka pembahasan. Rumus tersedia; fokus pada pilihan model dan syaratnya.",
    "questions": [
      {
        "id": "ht-m07-decision",
        "prompt": "Fo pada tiga arah balok adalah 1.4, 0.50, dan 0.13. Bagaimana memilih deret?",
        "options": [
          {
            "id": "o1",
            "label": "Periksa lebih banyak suku terutama pada arah Fo=0.13.",
            "feedback": "Syarat pendekatan berlaku per arah. Rata-rata Fo tidak menguji kesalahan pada arah terpanjang."
          },
          {
            "id": "o2",
            "label": "Pakai satu suku karena dua Fo sudah besar.",
            "feedback": "Periksa syarat model: Hasil kali memerlukan geometri, kondisi awal, dan kondisi batas yang dapat dipisahkan. Gunakan setengah ketebalan untuk solusi dinding simetris.",
            "misconceptionTag": "ht-m07-assumption-1"
          },
          {
            "id": "o3",
            "label": "Rata-ratakan ketiga Fo dahulu.",
            "feedback": "Periksa syarat model: Hasil kali memerlukan geometri, kondisi awal, dan kondisi batas yang dapat dipisahkan. Gunakan setengah ketebalan untuk solusi dinding simetris.",
            "misconceptionTag": "ht-m07-assumption-2"
          }
        ],
        "correctOptionId": "o1",
        "hint": "Hasil kali memerlukan geometri, kondisi awal, dan kondisi batas yang dapat dipisahkan. Gunakan setengah ketebalan untuk solusi dinding simetris.",
        "explanation": "Syarat pendekatan berlaku per arah. Rata-rata Fo tidak menguji kesalahan pada arah terpanjang."
      },
      {
        "id": "ht-m07-error",
        "prompt": "Seorang teman menghitung suhu bata dengan hanya satu dimensi lalu menyebutnya suhu pusat balok. Apa perbaikan pertama yang perlu kita lakukan?",
        "options": [
          {
            "id": "valid",
            "label": "Hitung tiga solusi dinding dan kalikan rasio suhu ternormalisasinya jika syarat pemisahan terpenuhi.",
            "feedback": "Pada balok dengan syarat yang dapat dipisahkan, $\\Theta=\\Theta_x\\Theta_y\\Theta_z$."
          },
          {
            "id": "numbers",
            "label": "Jumlahkan tiga suhu pusat dari solusi 1D.",
            "feedback": "Hasil kali berlaku pada rasio suhu, bukan penjumlahan suhu mutlak.",
            "misconceptionTag": "ht-m07-model-error-1"
          },
          {
            "id": "round",
            "label": "Ambil hanya dimensi terpendek tanpa memeriksa kehilangan kalor pada sisi lain.",
            "feedback": "Kalor masuk dari keenam sisi; satu arah saja perlu alasan bahwa arah lain dapat diabaikan.",
            "misconceptionTag": "ht-m07-model-error-2"
          }
        ],
        "correctOptionId": "valid",
        "explanation": "Untuk suhu awal seragam, sifat tetap, serta kondisi konveksi yang dapat dipisahkan, solusi balok adalah hasil kali tiga solusi dinding. Periksa $Bi_j$ dan $Fo_j$ dengan setengah ukuran tiap arah, lalu uji jumlah suku pada setiap deret.",
        "hint": "Normalisasikan suhu terhadap suhu awal dan suhu lingkungan."
      }
    ],
    "guidedTasks": [
      {
        "id": "ht-m07-guided",
        "mode": "spot-the-error",
        "title": "Periksa langkah teman",
        "prompt": "Temukan keputusan pertama yang tidak sah, lalu jelaskan perbaikannya.",
        "workSample": "Seorang teman menghitung suhu bata dengan hanya satu dimensi lalu menyebutnya suhu pusat balok.",
        "question": {
          "id": "ht-m07-error",
          "prompt": "Seorang teman menghitung suhu bata dengan hanya satu dimensi lalu menyebutnya suhu pusat balok. Apa perbaikan pertama yang perlu kita lakukan?",
          "options": [
            {
              "id": "valid",
              "label": "Hitung tiga solusi dinding dan kalikan rasio suhu ternormalisasinya jika syarat pemisahan terpenuhi.",
              "feedback": "Pada balok dengan syarat yang dapat dipisahkan, $\\Theta=\\Theta_x\\Theta_y\\Theta_z$."
            },
            {
              "id": "numbers",
              "label": "Jumlahkan tiga suhu pusat dari solusi 1D.",
              "feedback": "Hasil kali berlaku pada rasio suhu, bukan penjumlahan suhu mutlak.",
              "misconceptionTag": "ht-m07-model-error-1"
            },
            {
              "id": "round",
              "label": "Ambil hanya dimensi terpendek tanpa memeriksa kehilangan kalor pada sisi lain.",
              "feedback": "Kalor masuk dari keenam sisi; satu arah saja perlu alasan bahwa arah lain dapat diabaikan.",
              "misconceptionTag": "ht-m07-model-error-2"
            }
          ],
          "correctOptionId": "valid",
          "explanation": "Untuk suhu awal seragam, sifat tetap, serta kondisi konveksi yang dapat dipisahkan, solusi balok adalah hasil kali tiga solusi dinding. Periksa $Bi_j$ dan $Fo_j$ dengan setengah ukuran tiap arah, lalu uji jumlah suku pada setiap deret.",
          "hint": "Normalisasikan suhu terhadap suhu awal dan suhu lingkungan."
        }
      }
    ],
    "essayTasks": [
      {
        "id": "ht-m07-essay",
        "title": "Jelaskan alur tanpa menghitung ulang",
        "prompt": "Bata memiliki tiga ukuran berbeda. Apakah pendekatan satu suku sah pada ketiga arah? Susun jawaban dengan KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, dan ANALYSIS. Gambar skema berlabel dan jelaskan keputusan yang paling rawan salah.",
        "sections": [
          "KNOWN",
          "FIND",
          "SCHEMATIC",
          "GIVEN DATA",
          "ENGINEERING MODELS",
          "ANALYSIS"
        ],
        "hints": [
          "Mulai dari besaran yang diketahui dan yang diminta.",
          "Hasil kali memerlukan geometri, kondisi awal, dan kondisi batas yang dapat dipisahkan. Gunakan setengah ketebalan untuk solusi dinding simetris.",
          "Susun neraca, pilih hubungan bahan atau korelasi, lalu periksa hasil."
        ],
        "rubric": [
          {
            "id": "model",
            "label": "Model dan batas",
            "weight": 35,
            "fullCredit": "Hasil kali memerlukan geometri, kondisi awal, dan kondisi batas yang dapat dipisahkan. Gunakan setengah ketebalan untuk solusi dinding simetris."
          },
          {
            "id": "reasoning",
            "label": "Alur alasan",
            "weight": 40,
            "fullCredit": "Jika perubahan suhu belum mencapai batas jauh, gunakan solusi semi-tak hingga. Untuk suhu permukaan tetap, $(T-T_s)/(T_i-T_s)=\\operatorname{erf}[x/(2\\sqrt{\\alpha t})]$. Kedalaman yang terpengaruh bertambah sebanding dengan $\\sqrt{\\alpha t}$. Skema beda hingga eksplisit juga perlu batas langkah waktu agar stabil."
          },
          {
            "id": "check",
            "label": "Pemeriksaan hasil",
            "weight": 25,
            "fullCredit": "Saya memeriksa konvergensi dan batas jauh sebelum memakai pendekatan."
          }
        ],
        "verifiedOutline": "**KNOWN.** Bata memiliki tiga ukuran berbeda. Apakah pendekatan satu suku sah pada ketiga arah?\n\n**FIND.** Saya memeriksa konvergensi dan batas jauh sebelum memakai pendekatan.\n\n**SCHEMATIC.** Gunakan skema konsep pada materi, lalu tandai batas dan arah perpindahan.\n\n**GIVEN DATA.** Pakai hanya data pada kasus. Nyatakan data tambahan yang masih dibutuhkan.\n\n**ENGINEERING MODELS.** Hasil kali memerlukan geometri, kondisi awal, dan kondisi batas yang dapat dipisahkan. Gunakan setengah ketebalan untuk solusi dinding simetris.\n\n**ANALYSIS.** Jika perubahan suhu belum mencapai batas jauh, gunakan solusi semi-tak hingga. Untuk suhu permukaan tetap, $(T-T_s)/(T_i-T_s)=\\operatorname{erf}[x/(2\\sqrt{\\alpha t})]$. Kedalaman yang terpengaruh bertambah sebanding dengan $\\sqrt{\\alpha t}$. Skema beda hingga eksplisit juga perlu batas langkah waktu agar stabil.\n\nJika ketiga solusi ternormalisasi di pusat bernilai 0.8, 0.9, dan 0.95, hasil balok adalah $0.8\\times0.9\\times0.95=0.684$. Gunakan hasil ini dalam $T=T_\\infty+\\theta(T_i-T_\\infty)$.\n\n[MS3103_PindahPanasMassa-07-2024.pdf](https://drive.google.com/file/d/16agiIpAdZsT3_bb4DBVFbcUzCi4Fc4uw/view)"
      }
    ]
  },
  {
    "id": "ht-m08-practice",
    "kind": "practice",
    "slug": "ht-m08-practice",
    "title": "Latih pilihan model",
    "difficulty": "menengah",
    "estimatedMinutes": 12,
    "tags": [
      "m08"
    ],
    "intro": "Jelaskan alasanmu sebelum membuka pembahasan. Rumus tersedia; fokus pada pilihan model dan syaratnya.",
    "questions": [
      {
        "id": "ht-m08-decision",
        "prompt": "Bagian awal pelat tidak dipanaskan. Pada bagian mana lapisan termal mulai tumbuh?",
        "options": [
          {
            "id": "o1",
            "label": "Di awal bagian yang memiliki beda suhu.",
            "feedback": "Lapisan termal memerlukan beda suhu. Kontak dengan dinding saja membentuk lapisan kecepatan."
          },
          {
            "id": "o2",
            "label": "Selalu tepat di tepi depan.",
            "feedback": "Periksa syarat model: Gunakan konduktivitas fluida pada Nu. Panjang acuan dan suhu evaluasi sifat harus mengikuti korelasi.",
            "misconceptionTag": "ht-m08-assumption-1"
          },
          {
            "id": "o3",
            "label": "Hanya setelah aliran menjadi turbulen.",
            "feedback": "Periksa syarat model: Gunakan konduktivitas fluida pada Nu. Panjang acuan dan suhu evaluasi sifat harus mengikuti korelasi.",
            "misconceptionTag": "ht-m08-assumption-2"
          }
        ],
        "correctOptionId": "o1",
        "hint": "Gunakan konduktivitas fluida pada Nu. Panjang acuan dan suhu evaluasi sifat harus mengikuti korelasi.",
        "explanation": "Lapisan termal memerlukan beda suhu. Kontak dengan dinding saja membentuk lapisan kecepatan."
      },
      {
        "id": "ht-m08-error",
        "prompt": "Seorang teman langsung memakai koefisien lokal di ujung untuk menghitung seluruh panas pelat. Apa perbaikan pertama yang perlu kita lakukan?",
        "options": [
          {
            "id": "numbers",
            "label": "Pakai $h_L$ di ujung sebagai koefisien seluruh pelat.",
            "feedback": "Nilai lokal di ujung tidak mewakili seluruh daerah dengan lapisan batas yang berubah.",
            "misconceptionTag": "ht-m08-model-error-1"
          },
          {
            "id": "round",
            "label": "Pakai $h_x$ di tepi depan untuk seluruh luas karena nilainya paling besar.",
            "feedback": "Nilai dekat tepi depan tidak berlaku pada bagian hilir dan dapat singular pada model ideal.",
            "misconceptionTag": "ht-m08-model-error-2"
          },
          {
            "id": "valid",
            "label": "Gunakan $\\bar h_L=L^{-1}\\int_0^L h_x\\,dx$ untuk pelat isotermal berlebar tetap.",
            "feedback": "Integrasi menghitung sumbangan tiap bagian permukaan pada laju kalor total."
          }
        ],
        "correctOptionId": "valid",
        "explanation": "Untuk $T_s$ tetap dan lebar $W$ tetap, $q=W(T_s-T_\\infty)\\int_0^Lh_x\\,dx=\\bar h_LWL(T_s-T_\\infty)$. Jika $h_x=Cx^{-1/2}$, maka $\\bar h_L=2h_L$; faktor dua ini mengikuti bentuk khusus tersebut.",
        "hint": "Tulis $dq=h_x(T_s-T_\\infty)W\\,dx$, lalu integralkan."
      }
    ],
    "guidedTasks": [
      {
        "id": "ht-m08-guided",
        "mode": "spot-the-error",
        "title": "Periksa langkah teman",
        "prompt": "Temukan keputusan pertama yang tidak sah, lalu jelaskan perbaikannya.",
        "workSample": "Seorang teman langsung memakai koefisien lokal di ujung untuk menghitung seluruh panas pelat.",
        "question": {
          "id": "ht-m08-error",
          "prompt": "Seorang teman langsung memakai koefisien lokal di ujung untuk menghitung seluruh panas pelat. Apa perbaikan pertama yang perlu kita lakukan?",
          "options": [
            {
              "id": "numbers",
              "label": "Pakai $h_L$ di ujung sebagai koefisien seluruh pelat.",
              "feedback": "Nilai lokal di ujung tidak mewakili seluruh daerah dengan lapisan batas yang berubah.",
              "misconceptionTag": "ht-m08-model-error-1"
            },
            {
              "id": "round",
              "label": "Pakai $h_x$ di tepi depan untuk seluruh luas karena nilainya paling besar.",
              "feedback": "Nilai dekat tepi depan tidak berlaku pada bagian hilir dan dapat singular pada model ideal.",
              "misconceptionTag": "ht-m08-model-error-2"
            },
            {
              "id": "valid",
              "label": "Gunakan $\\bar h_L=L^{-1}\\int_0^L h_x\\,dx$ untuk pelat isotermal berlebar tetap.",
              "feedback": "Integrasi menghitung sumbangan tiap bagian permukaan pada laju kalor total."
            }
          ],
          "correctOptionId": "valid",
          "explanation": "Untuk $T_s$ tetap dan lebar $W$ tetap, $q=W(T_s-T_\\infty)\\int_0^Lh_x\\,dx=\\bar h_LWL(T_s-T_\\infty)$. Jika $h_x=Cx^{-1/2}$, maka $\\bar h_L=2h_L$; faktor dua ini mengikuti bentuk khusus tersebut.",
          "hint": "Tulis $dq=h_x(T_s-T_\\infty)W\\,dx$, lalu integralkan."
        }
      }
    ],
    "essayTasks": [
      {
        "id": "ht-m08-essay",
        "title": "Jelaskan alur tanpa menghitung ulang",
        "prompt": "Pelat baru mulai dipanaskan setelah beberapa sentimeter. Apakah lapisan termalnya mulai di tepi depan? Susun jawaban dengan KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, dan ANALYSIS. Gambar skema berlabel dan jelaskan keputusan yang paling rawan salah.",
        "sections": [
          "KNOWN",
          "FIND",
          "SCHEMATIC",
          "GIVEN DATA",
          "ENGINEERING MODELS",
          "ANALYSIS"
        ],
        "hints": [
          "Mulai dari besaran yang diketahui dan yang diminta.",
          "Gunakan konduktivitas fluida pada Nu. Panjang acuan dan suhu evaluasi sifat harus mengikuti korelasi.",
          "Susun neraca, pilih hubungan bahan atau korelasi, lalu periksa hasil."
        ],
        "rubric": [
          {
            "id": "model",
            "label": "Model dan batas",
            "weight": 35,
            "fullCredit": "Gunakan konduktivitas fluida pada Nu. Panjang acuan dan suhu evaluasi sifat harus mengikuti korelasi."
          },
          {
            "id": "reasoning",
            "label": "Alur alasan",
            "weight": 40,
            "fullCredit": "Untuk lebar pelat tetap, $\\bar h_L=L^{-1}\\int_0^Lh_x\\,dx$. Jangan menyamakan $h_L$ di ujung dengan $\\bar h_L$. Jika $h_x=Cx^{-1/2}$, integrasi memberi $\\bar h_L=2CL^{-1/2}=2h_L$. Hubungan ini mengikuti bentuk korelasi, bukan aturan untuk semua aliran."
          },
          {
            "id": "check",
            "label": "Pemeriksaan hasil",
            "weight": 25,
            "fullCredit": "Saya membedakan nilai lokal, rata-rata, dan suhu acuan sifat."
          }
        ],
        "verifiedOutline": "**KNOWN.** Pelat baru mulai dipanaskan setelah beberapa sentimeter. Apakah lapisan termalnya mulai di tepi depan?\n\n**FIND.** Saya membedakan nilai lokal, rata-rata, dan suhu acuan sifat.\n\n**SCHEMATIC.** Gunakan skema konsep pada materi, lalu tandai batas dan arah perpindahan.\n\n**GIVEN DATA.** Pakai hanya data pada kasus. Nyatakan data tambahan yang masih dibutuhkan.\n\n**ENGINEERING MODELS.** Gunakan konduktivitas fluida pada Nu. Panjang acuan dan suhu evaluasi sifat harus mengikuti korelasi.\n\n**ANALYSIS.** Untuk lebar pelat tetap, $\\bar h_L=L^{-1}\\int_0^Lh_x\\,dx$. Jangan menyamakan $h_L$ di ujung dengan $\\bar h_L$. Jika $h_x=Cx^{-1/2}$, integrasi memberi $\\bar h_L=2CL^{-1/2}=2h_L$. Hubungan ini mengikuti bentuk korelasi, bukan aturan untuk semua aliran.\n\nJika $h_x=10x^{-1/2}$ dalam satuan SI dan $L=1\\,\\mathrm m$, maka $h_L=10$ tetapi $\\bar h_L=20\\,\\mathrm{W/(m^2K)}$. Laju kalor seluruh pelat memakai koefisien rata-rata.\n\n[MS3103_PindahPanasMassa-08-2024.pdf](https://drive.google.com/file/d/1E_Q7Q3R6SZaOmqP65UE88bUDfE1TMWS8/view)"
      }
    ]
  },
  {
    "id": "ht-m09-practice",
    "kind": "practice",
    "slug": "ht-m09-practice",
    "title": "Latih pilihan model",
    "difficulty": "menengah",
    "estimatedMinutes": 12,
    "tags": [
      "m09"
    ],
    "intro": "Jelaskan alasanmu sebelum membuka pembahasan. Rumus tersedia; fokus pada pilihan model dan syaratnya.",
    "questions": [
      {
        "id": "ht-m09-decision",
        "prompt": "Re pelat melebihi rentang korelasi laminar. Apa langkah berikutnya?",
        "options": [
          {
            "id": "o1",
            "label": "Pilih korelasi transisi atau turbulen yang sesuai.",
            "feedback": "Korelasi hanya berlaku pada rentang yang diuji. Menulis angka di luar rentang tidak menjadikannya prediksi yang sah."
          },
          {
            "id": "o2",
            "label": "Tetap gunakan rumus laminar karena lebih pendek.",
            "feedback": "Periksa syarat model: Contoh korelasi ini untuk pelat isotermal dengan aliran laminar dari tepi depan, lazimnya ReL<5×10⁵ dan Pr≥0.6. Jangan memakainya untuk bola atau pipa silang.",
            "misconceptionTag": "ht-m09-assumption-1"
          },
          {
            "id": "o3",
            "label": "Hapus pengaruh kecepatan.",
            "feedback": "Periksa syarat model: Contoh korelasi ini untuk pelat isotermal dengan aliran laminar dari tepi depan, lazimnya ReL<5×10⁵ dan Pr≥0.6. Jangan memakainya untuk bola atau pipa silang.",
            "misconceptionTag": "ht-m09-assumption-2"
          }
        ],
        "correctOptionId": "o1",
        "hint": "Contoh korelasi ini untuk pelat isotermal dengan aliran laminar dari tepi depan, lazimnya ReL<5×10⁵ dan Pr≥0.6. Jangan memakainya untuk bola atau pipa silang.",
        "explanation": "Korelasi hanya berlaku pada rentang yang diuji. Menulis angka di luar rentang tidak menjadikannya prediksi yang sah."
      },
      {
        "id": "ht-m09-error",
        "prompt": "Seorang teman memakai diameter bola dalam korelasi pelat datar tanpa memeriksa geometri. Apa perbaikan pertama yang perlu kita lakukan?",
        "options": [
          {
            "id": "round",
            "label": "Pakai korelasi pelat dan kalikan hasilnya dengan luas bola.",
            "feedback": "Luas mengubah $q=hA\\Delta T$, tetapi tidak memperbaiki nilai $h$ dari korelasi yang salah.",
            "misconceptionTag": "ht-m09-model-error-2"
          },
          {
            "id": "valid",
            "label": "Pilih korelasi bola dengan diameter sebagai panjang acuan, lalu periksa rentang $Re$ dan $Pr$.",
            "feedback": "Kelengkungan dan pemisahan aliran pada bola memerlukan korelasi yang sesuai."
          },
          {
            "id": "numbers",
            "label": "Tetap pakai korelasi pelat, tetapi ganti panjangnya dengan radius bola.",
            "feedback": "Mengganti panjang saja tidak mengubah model pelat menjadi model bola.",
            "misconceptionTag": "ht-m09-model-error-1"
          }
        ],
        "correctOptionId": "valid",
        "explanation": "Korelasi mengikat geometri, panjang acuan, rezim aliran, dan suhu acuan sifat. Untuk bola, hitung $Re_D$ dan pilih korelasi bola yang mencakup kondisi soal. Setelah memperoleh $Nu_D$, gunakan $h=Nu_Dk_f/D$.",
        "hint": "Tentukan bentuk benda sebelum memilih bilangan Nusselt."
      }
    ],
    "guidedTasks": [
      {
        "id": "ht-m09-guided",
        "mode": "spot-the-error",
        "title": "Periksa langkah teman",
        "prompt": "Temukan keputusan pertama yang tidak sah, lalu jelaskan perbaikannya.",
        "workSample": "Seorang teman memakai diameter bola dalam korelasi pelat datar tanpa memeriksa geometri.",
        "question": {
          "id": "ht-m09-error",
          "prompt": "Seorang teman memakai diameter bola dalam korelasi pelat datar tanpa memeriksa geometri. Apa perbaikan pertama yang perlu kita lakukan?",
          "options": [
            {
              "id": "round",
              "label": "Pakai korelasi pelat dan kalikan hasilnya dengan luas bola.",
              "feedback": "Luas mengubah $q=hA\\Delta T$, tetapi tidak memperbaiki nilai $h$ dari korelasi yang salah.",
              "misconceptionTag": "ht-m09-model-error-2"
            },
            {
              "id": "valid",
              "label": "Pilih korelasi bola dengan diameter sebagai panjang acuan, lalu periksa rentang $Re$ dan $Pr$.",
              "feedback": "Kelengkungan dan pemisahan aliran pada bola memerlukan korelasi yang sesuai."
            },
            {
              "id": "numbers",
              "label": "Tetap pakai korelasi pelat, tetapi ganti panjangnya dengan radius bola.",
              "feedback": "Mengganti panjang saja tidak mengubah model pelat menjadi model bola.",
              "misconceptionTag": "ht-m09-model-error-1"
            }
          ],
          "correctOptionId": "valid",
          "explanation": "Korelasi mengikat geometri, panjang acuan, rezim aliran, dan suhu acuan sifat. Untuk bola, hitung $Re_D$ dan pilih korelasi bola yang mencakup kondisi soal. Setelah memperoleh $Nu_D$, gunakan $h=Nu_Dk_f/D$.",
          "hint": "Tentukan bentuk benda sebelum memilih bilangan Nusselt."
        }
      }
    ],
    "essayTasks": [
      {
        "id": "ht-m09-essay",
        "title": "Jelaskan alur tanpa menghitung ulang",
        "prompt": "Udara melewati pelat, silinder, dan bola. Bolehkah kita memakai satu korelasi untuk semuanya? Susun jawaban dengan KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, dan ANALYSIS. Gambar skema berlabel dan jelaskan keputusan yang paling rawan salah.",
        "sections": [
          "KNOWN",
          "FIND",
          "SCHEMATIC",
          "GIVEN DATA",
          "ENGINEERING MODELS",
          "ANALYSIS"
        ],
        "hints": [
          "Mulai dari besaran yang diketahui dan yang diminta.",
          "Contoh korelasi ini untuk pelat isotermal dengan aliran laminar dari tepi depan, lazimnya ReL<5×10⁵ dan Pr≥0.6. Jangan memakainya untuk bola atau pipa silang.",
          "Susun neraca, pilih hubungan bahan atau korelasi, lalu periksa hasil."
        ],
        "rubric": [
          {
            "id": "model",
            "label": "Model dan batas",
            "weight": 35,
            "fullCredit": "Contoh korelasi ini untuk pelat isotermal dengan aliran laminar dari tepi depan, lazimnya ReL<5×10⁵ dan Pr≥0.6. Jangan memakainya untuk bola atau pipa silang."
          },
          {
            "id": "reasoning",
            "label": "Alur alasan",
            "weight": 40,
            "fullCredit": "Banyak korelasi pelat memakai suhu film $(T_s+T_\\infty)/2$. Korelasi lain meminta sifat curah serta koreksi viskositas permukaan. Pada susunan pipa, kecepatan maksimum di celah dapat lebih besar dari kecepatan datang. Baca definisi sebelum memasukkan angka."
          },
          {
            "id": "check",
            "label": "Pemeriksaan hasil",
            "weight": 25,
            "fullCredit": "Saya memeriksa bentuk benda dan rentang korelasi."
          }
        ],
        "verifiedOutline": "**KNOWN.** Udara melewati pelat, silinder, dan bola. Bolehkah kita memakai satu korelasi untuk semuanya?\n\n**FIND.** Saya memeriksa bentuk benda dan rentang korelasi.\n\n**SCHEMATIC.** Gunakan skema konsep pada materi, lalu tandai batas dan arah perpindahan.\n\n**GIVEN DATA.** Pakai hanya data pada kasus. Nyatakan data tambahan yang masih dibutuhkan.\n\n**ENGINEERING MODELS.** Contoh korelasi ini untuk pelat isotermal dengan aliran laminar dari tepi depan, lazimnya ReL<5×10⁵ dan Pr≥0.6. Jangan memakainya untuk bola atau pipa silang.\n\n**ANALYSIS.** Banyak korelasi pelat memakai suhu film $(T_s+T_\\infty)/2$. Korelasi lain meminta sifat curah serta koreksi viskositas permukaan. Pada susunan pipa, kecepatan maksimum di celah dapat lebih besar dari kecepatan datang. Baca definisi sebelum memasukkan angka.\n\nUntuk pelat laminar contoh dengan $Re_L=10^4$, $Pr=1$, $k_f=0.03\\,\\mathrm{W/(mK)}$, dan $L=0.2\\,\\mathrm m$, $\\bar{Nu}_L=66.4$ dan $\\bar h=9.96\\,\\mathrm{W/(m^2K)}$.\n\n[MS3103_PindahPanasMassa-09-2024.pdf](https://drive.google.com/file/d/1yaNiDcqYWkjAc_HaWTic0ubi3ItH0jlG/view)"
      }
    ]
  },
  {
    "id": "ht-m10-practice",
    "kind": "practice",
    "slug": "ht-m10-practice",
    "title": "Latih pilihan model",
    "difficulty": "menengah",
    "estimatedMinutes": 12,
    "tags": [
      "m10"
    ],
    "intro": "Jelaskan alasanmu sebelum membuka pembahasan. Rumus tersedia; fokus pada pilihan model dan syaratnya.",
    "questions": [
      {
        "id": "ht-m10-decision",
        "prompt": "Re kecil, tetapi daerah masuk termal lebih panjang dari pipa. Apakah Nu=3.66 langsung sah?",
        "options": [
          {
            "id": "o1",
            "label": "Tidak; pilih korelasi daerah masuk termal.",
            "feedback": "Laminar dan berkembang penuh adalah dua syarat berbeda."
          },
          {
            "id": "o2",
            "label": "Ya; Re kecil cukup.",
            "feedback": "Periksa syarat model: Hubungan eksponensial memakai Ts tetap, h rata-rata, sifat tetap, serta rugi aksial kecil. Pw adalah perimeter basah; perimeter yang dipanaskan P bisa berbeda.",
            "misconceptionTag": "ht-m10-assumption-1"
          },
          {
            "id": "o3",
            "label": "Ya; semua aliran pipa memiliki Nu tetap.",
            "feedback": "Periksa syarat model: Hubungan eksponensial memakai Ts tetap, h rata-rata, sifat tetap, serta rugi aksial kecil. Pw adalah perimeter basah; perimeter yang dipanaskan P bisa berbeda.",
            "misconceptionTag": "ht-m10-assumption-2"
          }
        ],
        "correctOptionId": "o1",
        "hint": "Hubungan eksponensial memakai Ts tetap, h rata-rata, sifat tetap, serta rugi aksial kecil. Pw adalah perimeter basah; perimeter yang dipanaskan P bisa berbeda.",
        "explanation": "Laminar dan berkembang penuh adalah dua syarat berbeda."
      },
      {
        "id": "ht-m10-error",
        "prompt": "Seorang teman memakai seluruh perimeter basah anulus sebagai perimeter pemanasan, padahal hanya pipa dalam yang panas. Apa perbaikan pertama yang perlu kita lakukan?",
        "options": [
          {
            "id": "valid",
            "label": "Gunakan $P_h=\\pi D_i$ untuk luas panas dan $P_w=\\pi(D_i+D_o)$ untuk $D_h$.",
            "feedback": "Hanya sisi pipa dalam melepas kalor, tetapi kedua dinding membatasi aliran."
          },
          {
            "id": "numbers",
            "label": "Gunakan $P_h=P_w=\\pi(D_i+D_o)$ karena kedua dinding menyentuh air.",
            "feedback": "Dinding luar yang adiabatik tetap membasahi fluida, tetapi tidak menambah luas pemanasan.",
            "misconceptionTag": "ht-m10-model-error-1"
          },
          {
            "id": "round",
            "label": "Gunakan $P_h=\\pi(D_o-D_i)$ karena selisih diameter memberi celah.",
            "feedback": "$D_o-D_i$ adalah diameter hidraulik anulus; hasil kali dengan $\\pi$ bukan perimeter permukaan panas.",
            "misconceptionTag": "ht-m10-model-error-2"
          }
        ],
        "correctOptionId": "valid",
        "explanation": "Definisikan $D_i$ sebagai diameter luar pipa dalam dan $D_o$ sebagai diameter dalam selubung. Luas aliran $A_c=\\pi(D_o^2-D_i^2)/4$ dan $P_w=\\pi(D_o+D_i)$ memberi $D_h=D_o-D_i$. Jika hanya pipa dalam dipanaskan, luas panasnya $A_h=\\pi D_iL$.",
        "hint": "Pisahkan batas yang bersentuhan dengan aliran dari batas yang memberi kalor."
      }
    ],
    "guidedTasks": [
      {
        "id": "ht-m10-guided",
        "mode": "spot-the-error",
        "title": "Periksa langkah teman",
        "prompt": "Temukan keputusan pertama yang tidak sah, lalu jelaskan perbaikannya.",
        "workSample": "Seorang teman memakai seluruh perimeter basah anulus sebagai perimeter pemanasan, padahal hanya pipa dalam yang panas.",
        "question": {
          "id": "ht-m10-error",
          "prompt": "Seorang teman memakai seluruh perimeter basah anulus sebagai perimeter pemanasan, padahal hanya pipa dalam yang panas. Apa perbaikan pertama yang perlu kita lakukan?",
          "options": [
            {
              "id": "valid",
              "label": "Gunakan $P_h=\\pi D_i$ untuk luas panas dan $P_w=\\pi(D_i+D_o)$ untuk $D_h$.",
              "feedback": "Hanya sisi pipa dalam melepas kalor, tetapi kedua dinding membatasi aliran."
            },
            {
              "id": "numbers",
              "label": "Gunakan $P_h=P_w=\\pi(D_i+D_o)$ karena kedua dinding menyentuh air.",
              "feedback": "Dinding luar yang adiabatik tetap membasahi fluida, tetapi tidak menambah luas pemanasan.",
              "misconceptionTag": "ht-m10-model-error-1"
            },
            {
              "id": "round",
              "label": "Gunakan $P_h=\\pi(D_o-D_i)$ karena selisih diameter memberi celah.",
              "feedback": "$D_o-D_i$ adalah diameter hidraulik anulus; hasil kali dengan $\\pi$ bukan perimeter permukaan panas.",
              "misconceptionTag": "ht-m10-model-error-2"
            }
          ],
          "correctOptionId": "valid",
          "explanation": "Definisikan $D_i$ sebagai diameter luar pipa dalam dan $D_o$ sebagai diameter dalam selubung. Luas aliran $A_c=\\pi(D_o^2-D_i^2)/4$ dan $P_w=\\pi(D_o+D_i)$ memberi $D_h=D_o-D_i$. Jika hanya pipa dalam dipanaskan, luas panasnya $A_h=\\pi D_iL$.",
          "hint": "Pisahkan batas yang bersentuhan dengan aliran dari batas yang memberi kalor."
        }
      }
    ],
    "essayTasks": [
      {
        "id": "ht-m10-essay",
        "title": "Jelaskan alur tanpa menghitung ulang",
        "prompt": "Fluida masuk pipa bersuhu dinding tetap. Mengapa beda suhu mengecil sepanjang pipa? Susun jawaban dengan KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, dan ANALYSIS. Gambar skema berlabel dan jelaskan keputusan yang paling rawan salah.",
        "sections": [
          "KNOWN",
          "FIND",
          "SCHEMATIC",
          "GIVEN DATA",
          "ENGINEERING MODELS",
          "ANALYSIS"
        ],
        "hints": [
          "Mulai dari besaran yang diketahui dan yang diminta.",
          "Hubungan eksponensial memakai Ts tetap, h rata-rata, sifat tetap, serta rugi aksial kecil. Pw adalah perimeter basah; perimeter yang dipanaskan P bisa berbeda.",
          "Susun neraca, pilih hubungan bahan atau korelasi, lalu periksa hasil."
        ],
        "rubric": [
          {
            "id": "model",
            "label": "Model dan batas",
            "weight": 35,
            "fullCredit": "Hubungan eksponensial memakai Ts tetap, h rata-rata, sifat tetap, serta rugi aksial kecil. Pw adalah perimeter basah; perimeter yang dipanaskan P bisa berbeda."
          },
          {
            "id": "reasoning",
            "label": "Alur alasan",
            "weight": 40,
            "fullCredit": "Pipa bundar laminar yang berkembang penuh memberi $Nu=3.66$ untuk suhu dinding tetap dan $Nu=4.36$ untuk fluks tetap. Angka tersebut bukan nilai umum untuk daerah masuk atau anulus. Pada anulus, definisikan $D_i$ sebagai diameter luar pipa dalam dan $D_o$ sebagai diameter dalam selubung. Gunakan rasio $D_i/D_o$ serta sisi yang menerima kalor. Kedua dinding memberi $D_h=D_o-D_i$, tetapi jika hanya pipa dalam panas, luas panasnya $\\pi D_iL$."
          },
          {
            "id": "check",
            "label": "Pemeriksaan hasil",
            "weight": 25,
            "fullCredit": "Saya membedakan perimeter basah, perimeter panas, dan daerah masuk."
          }
        ],
        "verifiedOutline": "**KNOWN.** Fluida masuk pipa bersuhu dinding tetap. Mengapa beda suhu mengecil sepanjang pipa?\n\n**FIND.** Saya membedakan perimeter basah, perimeter panas, dan daerah masuk.\n\n**SCHEMATIC.** Gunakan skema konsep pada materi, lalu tandai batas dan arah perpindahan.\n\n**GIVEN DATA.** Pakai hanya data pada kasus. Nyatakan data tambahan yang masih dibutuhkan.\n\n**ENGINEERING MODELS.** Hubungan eksponensial memakai Ts tetap, h rata-rata, sifat tetap, serta rugi aksial kecil. Pw adalah perimeter basah; perimeter yang dipanaskan P bisa berbeda.\n\n**ANALYSIS.** Pipa bundar laminar yang berkembang penuh memberi $Nu=3.66$ untuk suhu dinding tetap dan $Nu=4.36$ untuk fluks tetap. Angka tersebut bukan nilai umum untuk daerah masuk atau anulus. Pada anulus, definisikan $D_i$ sebagai diameter luar pipa dalam dan $D_o$ sebagai diameter dalam selubung. Gunakan rasio $D_i/D_o$ serta sisi yang menerima kalor. Kedua dinding memberi $D_h=D_o-D_i$, tetapi jika hanya pipa dalam panas, luas panasnya $\\pi D_iL$.\n\nJika $\\bar hPL/(\\dot mc_p)=1$, $T_s=100^\\circ\\mathrm C$, dan $T_{m,i}=20^\\circ\\mathrm C$, maka $T_{m,o}=100-80e^{-1}=70.6^\\circ\\mathrm C$. Suhu keluar masih di bawah suhu dinding.\n\n[MS3103_PindahPanasMassa-10-2024.pdf](https://drive.google.com/file/d/124pwJDyqZCgyfnmXNDj3RfJKiM20Bgjh/view)"
      }
    ]
  },
  {
    "id": "ht-m11-practice",
    "kind": "practice",
    "slug": "ht-m11-practice",
    "title": "Latih pilihan model",
    "difficulty": "menengah",
    "estimatedMinutes": 12,
    "tags": [
      "m11"
    ],
    "intro": "Jelaskan alasanmu sebelum membuka pembahasan. Rumus tersedia; fokus pada pilihan model dan syaratnya.",
    "questions": [
      {
        "id": "ht-m11-decision",
        "prompt": "Data memberi Ra sekitar 10¹², tetapi rumus yang tersedia dibatasi aliran laminar. Apa respons yang tepat?",
        "options": [
          {
            "id": "o1",
            "label": "Jelaskan ketidaksesuaian rentang sebelum menafsirkan hasil.",
            "feedback": "Data dan syarat korelasi harus saling cocok. Soal dapat memuat asumsi yang perlu diuji."
          },
          {
            "id": "o2",
            "label": "Ubah Ra agar sesuai rumus.",
            "feedback": "Periksa syarat model: Panjang acuan pelat vertikal adalah tinggi. Untuk banyak korelasi pelat horizontal, panjang acuannya A/P. Sifat biasanya mengikuti suhu film.",
            "misconceptionTag": "ht-m11-assumption-1"
          },
          {
            "id": "o3",
            "label": "Anggap kata laminar pada soal selalu membuktikan model.",
            "feedback": "Periksa syarat model: Panjang acuan pelat vertikal adalah tinggi. Untuk banyak korelasi pelat horizontal, panjang acuannya A/P. Sifat biasanya mengikuti suhu film.",
            "misconceptionTag": "ht-m11-assumption-2"
          }
        ],
        "correctOptionId": "o1",
        "hint": "Panjang acuan pelat vertikal adalah tinggi. Untuk banyak korelasi pelat horizontal, panjang acuannya A/P. Sifat biasanya mengikuti suhu film.",
        "explanation": "Data dan syarat korelasi harus saling cocok. Soal dapat memuat asumsi yang perlu diuji."
      },
      {
        "id": "ht-m11-error",
        "prompt": "Seorang teman memakai tinggi pelat sebagai A/P untuk pelat horizontal tanpa menghitung perimeter. Apa perbaikan pertama yang perlu kita lakukan?",
        "options": [
          {
            "id": "numbers",
            "label": "Gunakan panjang sisi terpanjang untuk semua korelasi horizontal.",
            "feedback": "Panjang sisi dapat berlaku pada korelasi lain, tetapi bukan pengganti $A_s/P$.",
            "misconceptionTag": "ht-m11-model-error-1"
          },
          {
            "id": "round",
            "label": "Gunakan akar luas $\\sqrt{A_s}$ karena satuannya juga meter.",
            "feedback": "Untuk pelat persegi, $\\sqrt{A_s}$ empat kali $A_s/P$; Ra akan berbeda 64 kali.",
            "misconceptionTag": "ht-m11-model-error-2"
          },
          {
            "id": "valid",
            "label": "Hitung $L_c=A_s/P$ dari luas satu sisi pelat dan kelilingnya.",
            "feedback": "Panjang acuan harus mengikuti definisi korelasi, bukan hanya memiliki satuan yang benar."
          }
        ],
        "correctOptionId": "valid",
        "explanation": "Jika korelasi pelat horizontal memakai $L_c=A_s/P$, gunakan definisi itu dalam $Ra_{L_c}$ dan $Nu_{L_c}$. Untuk persegi sisi $a$, $L_c=a^2/(4a)=a/4$. Arah permukaan panas juga menentukan korelasi yang berlaku.",
        "hint": "Tuliskan luas dan keliling terlebih dahulu."
      }
    ],
    "guidedTasks": [
      {
        "id": "ht-m11-guided",
        "mode": "spot-the-error",
        "title": "Periksa langkah teman",
        "prompt": "Temukan keputusan pertama yang tidak sah, lalu jelaskan perbaikannya.",
        "workSample": "Seorang teman memakai tinggi pelat sebagai A/P untuk pelat horizontal tanpa menghitung perimeter.",
        "question": {
          "id": "ht-m11-error",
          "prompt": "Seorang teman memakai tinggi pelat sebagai A/P untuk pelat horizontal tanpa menghitung perimeter. Apa perbaikan pertama yang perlu kita lakukan?",
          "options": [
            {
              "id": "numbers",
              "label": "Gunakan panjang sisi terpanjang untuk semua korelasi horizontal.",
              "feedback": "Panjang sisi dapat berlaku pada korelasi lain, tetapi bukan pengganti $A_s/P$.",
              "misconceptionTag": "ht-m11-model-error-1"
            },
            {
              "id": "round",
              "label": "Gunakan akar luas $\\sqrt{A_s}$ karena satuannya juga meter.",
              "feedback": "Untuk pelat persegi, $\\sqrt{A_s}$ empat kali $A_s/P$; Ra akan berbeda 64 kali.",
              "misconceptionTag": "ht-m11-model-error-2"
            },
            {
              "id": "valid",
              "label": "Hitung $L_c=A_s/P$ dari luas satu sisi pelat dan kelilingnya.",
              "feedback": "Panjang acuan harus mengikuti definisi korelasi, bukan hanya memiliki satuan yang benar."
            }
          ],
          "correctOptionId": "valid",
          "explanation": "Jika korelasi pelat horizontal memakai $L_c=A_s/P$, gunakan definisi itu dalam $Ra_{L_c}$ dan $Nu_{L_c}$. Untuk persegi sisi $a$, $L_c=a^2/(4a)=a/4$. Arah permukaan panas juga menentukan korelasi yang berlaku.",
          "hint": "Tuliskan luas dan keliling terlebih dahulu."
        }
      }
    ],
    "essayTasks": [
      {
        "id": "ht-m11-essay",
        "title": "Jelaskan alur tanpa menghitung ulang",
        "prompt": "Pelat panas berada dalam fluida diam. Apa yang menggerakkan aliran tanpa pompa? Susun jawaban dengan KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, dan ANALYSIS. Gambar skema berlabel dan jelaskan keputusan yang paling rawan salah.",
        "sections": [
          "KNOWN",
          "FIND",
          "SCHEMATIC",
          "GIVEN DATA",
          "ENGINEERING MODELS",
          "ANALYSIS"
        ],
        "hints": [
          "Mulai dari besaran yang diketahui dan yang diminta.",
          "Panjang acuan pelat vertikal adalah tinggi. Untuk banyak korelasi pelat horizontal, panjang acuannya A/P. Sifat biasanya mengikuti suhu film.",
          "Susun neraca, pilih hubungan bahan atau korelasi, lalu periksa hasil."
        ],
        "rubric": [
          {
            "id": "model",
            "label": "Model dan batas",
            "weight": 35,
            "fullCredit": "Panjang acuan pelat vertikal adalah tinggi. Untuk banyak korelasi pelat horizontal, panjang acuannya A/P. Sifat biasanya mengikuti suhu film."
          },
          {
            "id": "reasoning",
            "label": "Alur alasan",
            "weight": 40,
            "fullCredit": "Pelat panas menghadap atas dan menghadap bawah tidak memakai korelasi yang sama. Ra besar juga dapat menolak asumsi laminar. Jika rumus pada ujian bertentangan dengan hasil Ra, tunjukkan hasil formal dan jelaskan batasnya. Untuk konveksi campuran, rasio $Gr/Re^2$ membantu menilai pengaruh apung."
          },
          {
            "id": "check",
            "label": "Pemeriksaan hasil",
            "weight": 25,
            "fullCredit": "Saya memeriksa arah permukaan, panjang acuan, dan Ra."
          }
        ],
        "verifiedOutline": "**KNOWN.** Pelat panas berada dalam fluida diam. Apa yang menggerakkan aliran tanpa pompa?\n\n**FIND.** Saya memeriksa arah permukaan, panjang acuan, dan Ra.\n\n**SCHEMATIC.** Gunakan skema konsep pada materi, lalu tandai batas dan arah perpindahan.\n\n**GIVEN DATA.** Pakai hanya data pada kasus. Nyatakan data tambahan yang masih dibutuhkan.\n\n**ENGINEERING MODELS.** Panjang acuan pelat vertikal adalah tinggi. Untuk banyak korelasi pelat horizontal, panjang acuannya A/P. Sifat biasanya mengikuti suhu film.\n\n**ANALYSIS.** Pelat panas menghadap atas dan menghadap bawah tidak memakai korelasi yang sama. Ra besar juga dapat menolak asumsi laminar. Jika rumus pada ujian bertentangan dengan hasil Ra, tunjukkan hasil formal dan jelaskan batasnya. Untuk konveksi campuran, rasio $Gr/Re^2$ membantu menilai pengaruh apung.\n\nPelat persegi sisi 0.4 m memiliki $A/P=0.16/1.6=0.1\\,\\mathrm m$. Memakai 0.4 m akan menaikkan Ra sebesar $(0.4/0.1)^3=64$ kali. Pilihan panjang dapat mengubah keputusan model.\n\n[MS3103_PindahPanasMassa-11-2024.pdf](https://drive.google.com/file/d/1olssQ78xc202U3buu-_sGNdaLGzKYMwJ/view)"
      }
    ]
  },
  {
    "id": "ht-m12-practice",
    "kind": "practice",
    "slug": "ht-m12-practice",
    "title": "Latih pilihan model",
    "difficulty": "menengah",
    "estimatedMinutes": 12,
    "tags": [
      "m12"
    ],
    "intro": "Jelaskan alasanmu sebelum membuka pembahasan. Rumus tersedia; fokus pada pilihan model dan syaratnya.",
    "questions": [
      {
        "id": "ht-m12-decision",
        "prompt": "Tabel tidak memberi k cairan atau Pr untuk persamaan Rohsenow. Apa yang sebaiknya kita laporkan?",
        "options": [
          {
            "id": "o1",
            "label": "Hasil bersyarat dan data sifat yang masih dibutuhkan.",
            "feedback": "Data yang kurang tidak menjadi pasti setelah substitusi. Pisahkan batas kritis dari kondisi operasi."
          },
          {
            "id": "o2",
            "label": "Angka pasti dengan mengarang Pr.",
            "feedback": "Periksa syarat model: Gunakan suhu jenuh pada tekanan kerja, bukan selalu 100°C. Rohsenow memerlukan sifat cairan serta konstanta pasangan cairan-permukaan.",
            "misconceptionTag": "ht-m12-assumption-1"
          },
          {
            "id": "o3",
            "label": "Fluks kritis sebagai fluks operasi.",
            "feedback": "Periksa syarat model: Gunakan suhu jenuh pada tekanan kerja, bukan selalu 100°C. Rohsenow memerlukan sifat cairan serta konstanta pasangan cairan-permukaan.",
            "misconceptionTag": "ht-m12-assumption-2"
          }
        ],
        "correctOptionId": "o1",
        "hint": "Gunakan suhu jenuh pada tekanan kerja, bukan selalu 100°C. Rohsenow memerlukan sifat cairan serta konstanta pasangan cairan-permukaan.",
        "explanation": "Data yang kurang tidak menjadi pasti setelah substitusi. Pisahkan batas kritis dari kondisi operasi."
      },
      {
        "id": "ht-m12-error",
        "prompt": "Seorang teman memakai suhu curah air sebagai suhu jenuh ketika menghitung superheat permukaan. Apa perbaikan pertama yang perlu kita lakukan?",
        "options": [
          {
            "id": "round",
            "label": "Pakai 100°C sebagai suhu jenuh pada semua tekanan.",
            "feedback": "Suhu jenuh berubah terhadap tekanan; 100°C hanya perkiraan untuk air pada 1 atm.",
            "misconceptionTag": "ht-m12-model-error-2"
          },
          {
            "id": "valid",
            "label": "Cari $T_{sat}$ pada tekanan kerja, lalu hitung $\\Delta T_e=T_s-T_{sat}$.",
            "feedback": "Suhu jenuh terkait keseimbangan fase pada tekanan kerja."
          },
          {
            "id": "numbers",
            "label": "Pakai $T_s-T_b$ untuk superheat meski cairan curah belum jenuh.",
            "feedback": "$T_s-T_b$ adalah beda suhu terhadap cairan curah, bukan superheat terhadap kejenuhan.",
            "misconceptionTag": "ht-m12-model-error-1"
          }
        ],
        "correctOptionId": "valid",
        "explanation": "Superheat permukaan memakai $T_s-T_{sat}(p)$. Pada cairan subdingin, $T_b<T_{sat}$ sehingga $T_s-T_b$ lebih besar. Pendidihan lokal dapat mulai sebelum seluruh cairan curah mencapai suhu jenuh; korelasi tetap harus cocok dengan kondisi ini.",
        "hint": "Pisahkan suhu permukaan, suhu curah, dan suhu jenuh."
      }
    ],
    "guidedTasks": [
      {
        "id": "ht-m12-guided",
        "mode": "spot-the-error",
        "title": "Periksa langkah teman",
        "prompt": "Temukan keputusan pertama yang tidak sah, lalu jelaskan perbaikannya.",
        "workSample": "Seorang teman memakai suhu curah air sebagai suhu jenuh ketika menghitung superheat permukaan.",
        "question": {
          "id": "ht-m12-error",
          "prompt": "Seorang teman memakai suhu curah air sebagai suhu jenuh ketika menghitung superheat permukaan. Apa perbaikan pertama yang perlu kita lakukan?",
          "options": [
            {
              "id": "round",
              "label": "Pakai 100°C sebagai suhu jenuh pada semua tekanan.",
              "feedback": "Suhu jenuh berubah terhadap tekanan; 100°C hanya perkiraan untuk air pada 1 atm.",
              "misconceptionTag": "ht-m12-model-error-2"
            },
            {
              "id": "valid",
              "label": "Cari $T_{sat}$ pada tekanan kerja, lalu hitung $\\Delta T_e=T_s-T_{sat}$.",
              "feedback": "Suhu jenuh terkait keseimbangan fase pada tekanan kerja."
            },
            {
              "id": "numbers",
              "label": "Pakai $T_s-T_b$ untuk superheat meski cairan curah belum jenuh.",
              "feedback": "$T_s-T_b$ adalah beda suhu terhadap cairan curah, bukan superheat terhadap kejenuhan.",
              "misconceptionTag": "ht-m12-model-error-1"
            }
          ],
          "correctOptionId": "valid",
          "explanation": "Superheat permukaan memakai $T_s-T_{sat}(p)$. Pada cairan subdingin, $T_b<T_{sat}$ sehingga $T_s-T_b$ lebih besar. Pendidihan lokal dapat mulai sebelum seluruh cairan curah mencapai suhu jenuh; korelasi tetap harus cocok dengan kondisi ini.",
          "hint": "Pisahkan suhu permukaan, suhu curah, dan suhu jenuh."
        }
      }
    ],
    "essayTasks": [
      {
        "id": "ht-m12-essay",
        "title": "Jelaskan alur tanpa menghitung ulang",
        "prompt": "Daya pemanas terus naik. Mengapa permukaan dapat makin panas setelah kemampuan pembuangan kalor menurun? Susun jawaban dengan KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, dan ANALYSIS. Gambar skema berlabel dan jelaskan keputusan yang paling rawan salah.",
        "sections": [
          "KNOWN",
          "FIND",
          "SCHEMATIC",
          "GIVEN DATA",
          "ENGINEERING MODELS",
          "ANALYSIS"
        ],
        "hints": [
          "Mulai dari besaran yang diketahui dan yang diminta.",
          "Gunakan suhu jenuh pada tekanan kerja, bukan selalu 100°C. Rohsenow memerlukan sifat cairan serta konstanta pasangan cairan-permukaan.",
          "Susun neraca, pilih hubungan bahan atau korelasi, lalu periksa hasil."
        ],
        "rubric": [
          {
            "id": "model",
            "label": "Model dan batas",
            "weight": 35,
            "fullCredit": "Gunakan suhu jenuh pada tekanan kerja, bukan selalu 100°C. Rohsenow memerlukan sifat cairan serta konstanta pasangan cairan-permukaan."
          },
          {
            "id": "reasoning",
            "label": "Alur alasan",
            "weight": 40,
            "fullCredit": "Rohsenow memberi $q^{\\prime\\prime}\\propto[\\Delta T_e/(C_{sf}h_{fg}Pr_l^n)]^3$ saat sifat tetap. Jika k cairan tidak tersedia, Pr dan hasil dapat belum pasti. Pada kondensasi, film makin tebal ke bawah. Susunan pipa vertikal dapat menambah cairan pada pipa di bawahnya."
          },
          {
            "id": "check",
            "label": "Pemeriksaan hasil",
            "weight": 25,
            "fullCredit": "Saya membedakan suhu curah, suhu jenuh, superheat, dan batas kritis."
          }
        ],
        "verifiedOutline": "**KNOWN.** Daya pemanas terus naik. Mengapa permukaan dapat makin panas setelah kemampuan pembuangan kalor menurun?\n\n**FIND.** Saya membedakan suhu curah, suhu jenuh, superheat, dan batas kritis.\n\n**SCHEMATIC.** Gunakan skema konsep pada materi, lalu tandai batas dan arah perpindahan.\n\n**GIVEN DATA.** Pakai hanya data pada kasus. Nyatakan data tambahan yang masih dibutuhkan.\n\n**ENGINEERING MODELS.** Gunakan suhu jenuh pada tekanan kerja, bukan selalu 100°C. Rohsenow memerlukan sifat cairan serta konstanta pasangan cairan-permukaan.\n\n**ANALYSIS.** Rohsenow memberi $q^{\\prime\\prime}\\propto[\\Delta T_e/(C_{sf}h_{fg}Pr_l^n)]^3$ saat sifat tetap. Jika k cairan tidak tersedia, Pr dan hasil dapat belum pasti. Pada kondensasi, film makin tebal ke bawah. Susunan pipa vertikal dapat menambah cairan pada pipa di bawahnya.\n\nJika kalor laten $h_{fg}=2.0\\times10^6\\,\\mathrm{J/kg}$ dan daya yang benar-benar menguapkan cairan 2 kW, $\\dot m=2000/(2.0\\times10^6)=0.001\\,\\mathrm{kg/s}$. Panas untuk menaikkan suhu cairan belum termasuk angka ini.\n\n[MS3103_PindahPanasMassa-12-2024.pdf](https://drive.google.com/file/d/13GUmZeO6I74Bj3UDZtmjiaq0asO6bfxo/view)"
      }
    ]
  },
  {
    "id": "ht-m13-practice",
    "kind": "practice",
    "slug": "ht-m13-practice",
    "title": "Latih pilihan model",
    "difficulty": "menengah",
    "estimatedMinutes": 12,
    "tags": [
      "m13"
    ],
    "intro": "Jelaskan alasanmu sebelum membuka pembahasan. Rumus tersedia; fokus pada pilihan model dan syaratnya.",
    "questions": [
      {
        "id": "ht-m13-decision",
        "prompt": "UA dan kedua suhu masuk diketahui, tetapi suhu keluar belum diketahui. Pilihan awal mana yang tepat?",
        "options": [
          {
            "id": "o1",
            "label": "Gunakan efektivitas-NTU dan neraca energi.",
            "feedback": "NTU memakai data yang sudah tersedia. Suhu keluar mengikuti q dan kapasitas tiap aliran."
          },
          {
            "id": "o2",
            "label": "Tebak kedua suhu keluar sebagai data tetap.",
            "feedback": "Periksa syarat model: Neraca ini menganggap keadaan tunak, rugi ke luar kecil, dan tidak ada kerja. Untuk perubahan fase, gunakan perubahan entalpi yang sesuai.",
            "misconceptionTag": "ht-m13-assumption-1"
          },
          {
            "id": "o3",
            "label": "Ganti beda suhu dengan selisih dua suhu masuk untuk semua posisi.",
            "feedback": "Periksa syarat model: Neraca ini menganggap keadaan tunak, rugi ke luar kecil, dan tidak ada kerja. Untuk perubahan fase, gunakan perubahan entalpi yang sesuai.",
            "misconceptionTag": "ht-m13-assumption-2"
          }
        ],
        "correctOptionId": "o1",
        "hint": "Neraca ini menganggap keadaan tunak, rugi ke luar kecil, dan tidak ada kerja. Untuk perubahan fase, gunakan perubahan entalpi yang sesuai.",
        "explanation": "NTU memakai data yang sudah tersedia. Suhu keluar mengikuti q dan kapasitas tiap aliran."
      },
      {
        "id": "ht-m13-error",
        "prompt": "Seorang teman memakai C aliran panas sebagai Cmin tanpa membandingkan kedua aliran. Apa perbaikan pertama yang perlu kita lakukan?",
        "options": [
          {
            "id": "valid",
            "label": "Hitung $C_h=\\dot m_hc_{p,h}$ dan $C_c=\\dot m_cc_{p,c}$, lalu pilih nilai yang lebih kecil.",
            "feedback": "$C$ menyatakan perubahan daya kalor per kelvin dan bergantung pada laju massa serta kalor jenis."
          },
          {
            "id": "numbers",
            "label": "Pilih aliran yang suhunya lebih rendah sebagai $C_{min}$.",
            "feedback": "Suhu aliran tidak menentukan besar laju kapasitas kalornya.",
            "misconceptionTag": "ht-m13-model-error-1"
          },
          {
            "id": "round",
            "label": "Pilih aliran dengan laju massa lebih kecil tanpa membandingkan $c_p$.",
            "feedback": "Laju massa saja belum cukup jika kedua fluida memiliki kalor jenis berbeda.",
            "misconceptionTag": "ht-m13-model-error-2"
          }
        ],
        "correctOptionId": "valid",
        "explanation": "Untuk dua aliran tanpa perubahan fase, $C_{min}=\\min(\\dot m_hc_{p,h},\\dot m_cc_{p,c})$. Gunakan nilai itu pada $q_{max}=C_{min}(T_{h,i}-T_{c,i})$ dan $NTU=UA/C_{min}$. Aliran panas tidak selalu menjadi $C_{min}$.",
        "hint": "Bandingkan hasil kali laju massa dan kalor jenis kedua aliran."
      }
    ],
    "guidedTasks": [
      {
        "id": "ht-m13-guided",
        "mode": "spot-the-error",
        "title": "Periksa langkah teman",
        "prompt": "Temukan keputusan pertama yang tidak sah, lalu jelaskan perbaikannya.",
        "workSample": "Seorang teman memakai C aliran panas sebagai Cmin tanpa membandingkan kedua aliran.",
        "question": {
          "id": "ht-m13-error",
          "prompt": "Seorang teman memakai C aliran panas sebagai Cmin tanpa membandingkan kedua aliran. Apa perbaikan pertama yang perlu kita lakukan?",
          "options": [
            {
              "id": "valid",
              "label": "Hitung $C_h=\\dot m_hc_{p,h}$ dan $C_c=\\dot m_cc_{p,c}$, lalu pilih nilai yang lebih kecil.",
              "feedback": "$C$ menyatakan perubahan daya kalor per kelvin dan bergantung pada laju massa serta kalor jenis."
            },
            {
              "id": "numbers",
              "label": "Pilih aliran yang suhunya lebih rendah sebagai $C_{min}$.",
              "feedback": "Suhu aliran tidak menentukan besar laju kapasitas kalornya.",
              "misconceptionTag": "ht-m13-model-error-1"
            },
            {
              "id": "round",
              "label": "Pilih aliran dengan laju massa lebih kecil tanpa membandingkan $c_p$.",
              "feedback": "Laju massa saja belum cukup jika kedua fluida memiliki kalor jenis berbeda.",
              "misconceptionTag": "ht-m13-model-error-2"
            }
          ],
          "correctOptionId": "valid",
          "explanation": "Untuk dua aliran tanpa perubahan fase, $C_{min}=\\min(\\dot m_hc_{p,h},\\dot m_cc_{p,c})$. Gunakan nilai itu pada $q_{max}=C_{min}(T_{h,i}-T_{c,i})$ dan $NTU=UA/C_{min}$. Aliran panas tidak selalu menjadi $C_{min}$.",
          "hint": "Bandingkan hasil kali laju massa dan kalor jenis kedua aliran."
        }
      }
    ],
    "essayTasks": [
      {
        "id": "ht-m13-essay",
        "title": "Jelaskan alur tanpa menghitung ulang",
        "prompt": "Suhu masuk kedua aliran diketahui, tetapi suhu keluarnya belum ada. Metode mana yang lebih langsung? Susun jawaban dengan KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, dan ANALYSIS. Gambar skema berlabel dan jelaskan keputusan yang paling rawan salah.",
        "sections": [
          "KNOWN",
          "FIND",
          "SCHEMATIC",
          "GIVEN DATA",
          "ENGINEERING MODELS",
          "ANALYSIS"
        ],
        "hints": [
          "Mulai dari besaran yang diketahui dan yang diminta.",
          "Neraca ini menganggap keadaan tunak, rugi ke luar kecil, dan tidak ada kerja. Untuk perubahan fase, gunakan perubahan entalpi yang sesuai.",
          "Susun neraca, pilih hubungan bahan atau korelasi, lalu periksa hasil."
        ],
        "rubric": [
          {
            "id": "model",
            "label": "Model dan batas",
            "weight": 35,
            "fullCredit": "Neraca ini menganggap keadaan tunak, rugi ke luar kecil, dan tidak ada kerja. Untuk perubahan fase, gunakan perubahan entalpi yang sesuai."
          },
          {
            "id": "reasoning",
            "label": "Alur alasan",
            "weight": 40,
            "fullCredit": "Untuk aliran berlawanan, $\\Delta T_1=T_{h,i}-T_{c,o}$ dan $\\Delta T_2=T_{h,o}-T_{c,i}$. Lalu $\\Delta T_{lm}=(\\Delta T_1-\\Delta T_2)/\\ln(\\Delta T_1/\\Delta T_2)$. Metode NTU memakai $\\varepsilon=q/[C_{min}(T_{h,i}-T_{c,i})]$, $NTU=UA/C_{min}$, dan $C_r=C_{min}/C_{max}$."
          },
          {
            "id": "check",
            "label": "Pemeriksaan hasil",
            "weight": 25,
            "fullCredit": "Saya memeriksa Cmin, pasangan suhu, dan neraca kedua aliran."
          }
        ],
        "verifiedOutline": "**KNOWN.** Suhu masuk kedua aliran diketahui, tetapi suhu keluarnya belum ada. Metode mana yang lebih langsung?\n\n**FIND.** Saya memeriksa Cmin, pasangan suhu, dan neraca kedua aliran.\n\n**SCHEMATIC.** Gunakan skema konsep pada materi, lalu tandai batas dan arah perpindahan.\n\n**GIVEN DATA.** Pakai hanya data pada kasus. Nyatakan data tambahan yang masih dibutuhkan.\n\n**ENGINEERING MODELS.** Neraca ini menganggap keadaan tunak, rugi ke luar kecil, dan tidak ada kerja. Untuk perubahan fase, gunakan perubahan entalpi yang sesuai.\n\n**ANALYSIS.** Untuk aliran berlawanan, $\\Delta T_1=T_{h,i}-T_{c,o}$ dan $\\Delta T_2=T_{h,o}-T_{c,i}$. Lalu $\\Delta T_{lm}=(\\Delta T_1-\\Delta T_2)/\\ln(\\Delta T_1/\\Delta T_2)$. Metode NTU memakai $\\varepsilon=q/[C_{min}(T_{h,i}-T_{c,i})]$, $NTU=UA/C_{min}$, dan $C_r=C_{min}/C_{max}$.\n\nDengan $C_h=2\\,\\mathrm{kW/K}$, $C_c=3\\,\\mathrm{kW/K}$, beda suhu masuk 60 K, dan $\\varepsilon=0.7$, $q=0.7(2)(60)=84\\,\\mathrm{kW}$. Aliran panas turun 42 K; aliran dingin naik 28 K. Kedua neraca memberi q yang sama.\n\n[MS3103_PindahPanasMassa-13-2024.pdf](https://drive.google.com/file/d/1ccnwg1ZMbn_afq7tPATl134xLH5Grbel/view)"
      }
    ]
  },
  {
    "id": "ht-m14-practice",
    "kind": "practice",
    "slug": "ht-m14-practice",
    "title": "Latih pilihan model",
    "difficulty": "menengah",
    "estimatedMinutes": 12,
    "tags": [
      "m14"
    ],
    "intro": "Jelaskan alasanmu sebelum membuka pembahasan. Rumus tersedia; fokus pada pilihan model dan syaratnya.",
    "questions": [
      {
        "id": "ht-m14-decision",
        "prompt": "Tabel memakai λT dalam μm·K, tetapi lembar soal menulis mm. Apa yang harus dilakukan?",
        "options": [
          {
            "id": "o1",
            "label": "Samakan satuan dengan tabel dan nyatakan jika μm hanya dugaan koreksi.",
            "feedback": "mm dapat dikonversi ke μm. Jika isi soal mengarah pada salah cetak, pisahkan hasil tafsir literal dan tafsir koreksi."
          },
          {
            "id": "o2",
            "label": "Ganti satuan diam-diam.",
            "feedback": "Periksa syarat model: Bentuk pita ini memakai emisivitas konstan pada pita. Gunakan T dalam K dan satuan λ yang sama dengan tabel, biasanya μm.",
            "misconceptionTag": "ht-m14-assumption-1"
          },
          {
            "id": "o3",
            "label": "Campur mm dan μm karena keduanya panjang.",
            "feedback": "Periksa syarat model: Bentuk pita ini memakai emisivitas konstan pada pita. Gunakan T dalam K dan satuan λ yang sama dengan tabel, biasanya μm.",
            "misconceptionTag": "ht-m14-assumption-2"
          }
        ],
        "correctOptionId": "o1",
        "hint": "Bentuk pita ini memakai emisivitas konstan pada pita. Gunakan T dalam K dan satuan λ yang sama dengan tabel, biasanya μm.",
        "explanation": "Perbedaan mm dan μm mengubah λT seribu kali. Ubah satuan secara sah; jika menduga salah cetak, tulis alasan dan hasil bersyaratnya."
      },
      {
        "id": "ht-m14-error",
        "prompt": "Seorang teman memakai suhu Celsius pada pangkat empat dalam hukum Stefan-Boltzmann. Apa perbaikan pertama yang perlu kita lakukan?",
        "options": [
          {
            "id": "numbers",
            "label": "Hitung suhu Celsius pangkat empat, lalu tambahkan 273.15.",
            "feedback": "Operasi pangkat tidak dapat dipertukarkan dengan penambahan 273.15.",
            "misconceptionTag": "ht-m14-model-error-1"
          },
          {
            "id": "round",
            "label": "Pangkatkan hanya selisih suhu: $(T_s-T_{sur})^4$.",
            "feedback": "Kalor bersih memakai $T_s^4-T_{sur}^4$, yang tidak sama dengan $(T_s-T_{sur})^4$.",
            "misconceptionTag": "ht-m14-model-error-2"
          },
          {
            "id": "valid",
            "label": "Ubah setiap suhu ke kelvin sebelum menghitung $T^4$.",
            "feedback": "Hukum Stefan-Boltzmann memakai suhu mutlak; konversi harus mendahului pemangkatan."
          }
        ],
        "correctOptionId": "valid",
        "explanation": "Gunakan $T_K=T_{^\\circ C}+273.15$. Emisi abu-abu per luas adalah $E=\\varepsilon\\sigma T_K^4$. Untuk permukaan kecil dalam lingkungan besar yang sesuai model, kalor bersih memakai $\\varepsilon\\sigma A(T_s^4-T_{sur}^4)$ dengan kedua suhu dalam kelvin.",
        "hint": "Tentukan apakah yang dihitung emisi atau kalor bersih, lalu periksa skala suhu."
      }
    ],
    "guidedTasks": [
      {
        "id": "ht-m14-guided",
        "mode": "spot-the-error",
        "title": "Periksa langkah teman",
        "prompt": "Temukan keputusan pertama yang tidak sah, lalu jelaskan perbaikannya.",
        "workSample": "Seorang teman memakai suhu Celsius pada pangkat empat dalam hukum Stefan-Boltzmann.",
        "question": {
          "id": "ht-m14-error",
          "prompt": "Seorang teman memakai suhu Celsius pada pangkat empat dalam hukum Stefan-Boltzmann. Apa perbaikan pertama yang perlu kita lakukan?",
          "options": [
            {
              "id": "numbers",
              "label": "Hitung suhu Celsius pangkat empat, lalu tambahkan 273.15.",
              "feedback": "Operasi pangkat tidak dapat dipertukarkan dengan penambahan 273.15.",
              "misconceptionTag": "ht-m14-model-error-1"
            },
            {
              "id": "round",
              "label": "Pangkatkan hanya selisih suhu: $(T_s-T_{sur})^4$.",
              "feedback": "Kalor bersih memakai $T_s^4-T_{sur}^4$, yang tidak sama dengan $(T_s-T_{sur})^4$.",
              "misconceptionTag": "ht-m14-model-error-2"
            },
            {
              "id": "valid",
              "label": "Ubah setiap suhu ke kelvin sebelum menghitung $T^4$.",
              "feedback": "Hukum Stefan-Boltzmann memakai suhu mutlak; konversi harus mendahului pemangkatan."
            }
          ],
          "correctOptionId": "valid",
          "explanation": "Gunakan $T_K=T_{^\\circ C}+273.15$. Emisi abu-abu per luas adalah $E=\\varepsilon\\sigma T_K^4$. Untuk permukaan kecil dalam lingkungan besar yang sesuai model, kalor bersih memakai $\\varepsilon\\sigma A(T_s^4-T_{sur}^4)$ dengan kedua suhu dalam kelvin.",
          "hint": "Tentukan apakah yang dihitung emisi atau kalor bersih, lalu periksa skala suhu."
        }
      }
    ],
    "essayTasks": [
      {
        "id": "ht-m14-essay",
        "title": "Jelaskan alur tanpa menghitung ulang",
        "prompt": "Detektor hanya menerima radiasi pada satu pita. Mengapa εσT⁴ saja belum menjawab daya dalam pita? Susun jawaban dengan KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, dan ANALYSIS. Gambar skema berlabel dan jelaskan keputusan yang paling rawan salah.",
        "sections": [
          "KNOWN",
          "FIND",
          "SCHEMATIC",
          "GIVEN DATA",
          "ENGINEERING MODELS",
          "ANALYSIS"
        ],
        "hints": [
          "Mulai dari besaran yang diketahui dan yang diminta.",
          "Bentuk pita ini memakai emisivitas konstan pada pita. Gunakan T dalam K dan satuan λ yang sama dengan tabel, biasanya μm.",
          "Susun neraca, pilih hubungan bahan atau korelasi, lalu periksa hasil."
        ],
        "rubric": [
          {
            "id": "model",
            "label": "Model dan batas",
            "weight": 35,
            "fullCredit": "Bentuk pita ini memakai emisivitas konstan pada pita. Gunakan T dalam K dan satuan λ yang sama dengan tabel, biasanya μm."
          },
          {
            "id": "reasoning",
            "label": "Alur alasan",
            "weight": 40,
            "fullCredit": "Permukaan menerima iradiasi G dan mengeluarkan radiositas J. Untuk permukaan opak difus abu-abu, $J=\\varepsilon\\sigma T^4+(1-\\varepsilon)G$ dan $q^{\\prime\\prime}=J-G$. Sifat memenuhi $\\alpha+\\rho+\\tau=1$. Untuk opak, $\\tau=0$. Hukum Kirchhoff perlu syarat spektral dan kesetimbangan yang sesuai."
          },
          {
            "id": "check",
            "label": "Pemeriksaan hasil",
            "weight": 25,
            "fullCredit": "Saya membedakan emisi, iradiasi, radiositas, dan kalor bersih."
          }
        ],
        "verifiedOutline": "**KNOWN.** Detektor hanya menerima radiasi pada satu pita. Mengapa εσT⁴ saja belum menjawab daya dalam pita?\n\n**FIND.** Saya membedakan emisi, iradiasi, radiositas, dan kalor bersih.\n\n**SCHEMATIC.** Gunakan skema konsep pada materi, lalu tandai batas dan arah perpindahan.\n\n**GIVEN DATA.** Pakai hanya data pada kasus. Nyatakan data tambahan yang masih dibutuhkan.\n\n**ENGINEERING MODELS.** Bentuk pita ini memakai emisivitas konstan pada pita. Gunakan T dalam K dan satuan λ yang sama dengan tabel, biasanya μm.\n\n**ANALYSIS.** Permukaan menerima iradiasi G dan mengeluarkan radiositas J. Untuk permukaan opak difus abu-abu, $J=\\varepsilon\\sigma T^4+(1-\\varepsilon)G$ dan $q^{\\prime\\prime}=J-G$. Sifat memenuhi $\\alpha+\\rho+\\tau=1$. Untuk opak, $\\tau=0$. Hukum Kirchhoff perlu syarat spektral dan kesetimbangan yang sesuai.\n\nJika tabel memberi $F_1=0.30$ dan $F_2=0.65$, pita memuat 35% emisi benda hitam. Pada emisivitas abu-abu 0.8, daya pita adalah $0.8(0.35)A\\sigma T^4$. Kita mengurangkan fraksi, bukan panjang gelombang.\n\n[MS3103_PindahPanasMassa-14-2024.pdf](https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view)"
      }
    ]
  },
  {
    "id": "ht-m15-practice",
    "kind": "practice",
    "slug": "ht-m15-practice",
    "title": "Latih pilihan model",
    "difficulty": "menengah",
    "estimatedMinutes": 12,
    "tags": [
      "m15"
    ],
    "intro": "Jelaskan alasanmu sebelum membuka pembahasan. Rumus tersedia; fokus pada pilihan model dan syaratnya.",
    "questions": [
      {
        "id": "ht-m15-decision",
        "prompt": "Dua silinder panjang sepusat membentuk selubung radiasi. Permukaan 1 adalah sisi luar silinder dalam dan permukaan 2 adalah sisi dalam silinder luar. Abaikan ujung sehingga $F_{12}=1$. Jika $A_2=2A_1$, berapa $F_{21}$?",
        "options": [
          {
            "id": "o1",
            "label": "0.5, dari resiprositas.",
            "feedback": "A1F12=A2F21 memberi F21=A1/A2=0.5. Faktor pandang tidak boleh melebihi satu."
          },
          {
            "id": "o2",
            "label": "1, karena F12=1.",
            "feedback": "Periksa syarat model: Jumlah sama dengan satu berlaku untuk selubung tertutup, termasuk bukaan yang dimodelkan sebagai permukaan. Permukaan cekung dapat melihat dirinya sendiri.",
            "misconceptionTag": "ht-m15-assumption-1"
          },
          {
            "id": "o3",
            "label": "2, karena luas luar dua kali.",
            "feedback": "Periksa syarat model: Jumlah sama dengan satu berlaku untuk selubung tertutup, termasuk bukaan yang dimodelkan sebagai permukaan. Permukaan cekung dapat melihat dirinya sendiri.",
            "misconceptionTag": "ht-m15-assumption-2"
          }
        ],
        "correctOptionId": "o1",
        "hint": "Jumlah sama dengan satu berlaku untuk selubung tertutup, termasuk bukaan yang dimodelkan sebagai permukaan. Permukaan cekung dapat melihat dirinya sendiri.",
        "explanation": "A1F12=A2F21 memberi F21=A1/A2=0.5. Faktor pandang tidak boleh melebihi satu."
      },
      {
        "id": "ht-m15-error",
        "prompt": "Seorang teman menyamakan dinding reflektif dengan dinding adiabatik tanpa neraca energi. Apa perbaikan pertama yang perlu kita lakukan?",
        "options": [
          {
            "id": "round",
            "label": "Tetapkan suhu dinding nol karena sebagian besar radiasi dipantulkan.",
            "feedback": "Reflektivitas tinggi tidak menentukan suhu dinding atau menghapus emisinya.",
            "misconceptionTag": "ht-m15-model-error-2"
          },
          {
            "id": "valid",
            "label": "Tulis neraca dinding; $q_{net}=0$ hanya berlaku jika kondisi adiabatik tunak memang terpenuhi.",
            "feedback": "Reflektivitas adalah sifat optik; neraca dan kondisi batas menentukan kalor bersih serta suhu."
          },
          {
            "id": "numbers",
            "label": "Tetapkan $J=G$ hanya karena reflektivitas dinding 0.95.",
            "feedback": "Dinding dengan reflektivitas 0.95 masih menyerap dan memancarkan radiasi.",
            "misconceptionTag": "ht-m15-model-error-1"
          }
        ],
        "correctOptionId": "valid",
        "explanation": "Pada dinding abu-abu yang adiabatik dan tunak, neraca memberi $J=G$. Hubungan $J=\\varepsilon\\sigma T^4+(1-\\varepsilon)G$ kemudian memberi $J=G=\\sigma T^4$ jika $\\varepsilon>0$. Untuk reflektor sempurna ($\\varepsilon=0$), neraca radiasi saja tidak menentukan suhu.",
        "hint": "Periksa apakah dinding melepas kalor lewat konduksi atau konveksi."
      }
    ],
    "guidedTasks": [
      {
        "id": "ht-m15-guided",
        "mode": "spot-the-error",
        "title": "Periksa langkah teman",
        "prompt": "Temukan keputusan pertama yang tidak sah, lalu jelaskan perbaikannya.",
        "workSample": "Seorang teman menyamakan dinding reflektif dengan dinding adiabatik tanpa neraca energi.",
        "question": {
          "id": "ht-m15-error",
          "prompt": "Seorang teman menyamakan dinding reflektif dengan dinding adiabatik tanpa neraca energi. Apa perbaikan pertama yang perlu kita lakukan?",
          "options": [
            {
              "id": "round",
              "label": "Tetapkan suhu dinding nol karena sebagian besar radiasi dipantulkan.",
              "feedback": "Reflektivitas tinggi tidak menentukan suhu dinding atau menghapus emisinya.",
              "misconceptionTag": "ht-m15-model-error-2"
            },
            {
              "id": "valid",
              "label": "Tulis neraca dinding; $q_{net}=0$ hanya berlaku jika kondisi adiabatik tunak memang terpenuhi.",
              "feedback": "Reflektivitas adalah sifat optik; neraca dan kondisi batas menentukan kalor bersih serta suhu."
            },
            {
              "id": "numbers",
              "label": "Tetapkan $J=G$ hanya karena reflektivitas dinding 0.95.",
              "feedback": "Dinding dengan reflektivitas 0.95 masih menyerap dan memancarkan radiasi.",
              "misconceptionTag": "ht-m15-model-error-1"
            }
          ],
          "correctOptionId": "valid",
          "explanation": "Pada dinding abu-abu yang adiabatik dan tunak, neraca memberi $J=G$. Hubungan $J=\\varepsilon\\sigma T^4+(1-\\varepsilon)G$ kemudian memberi $J=G=\\sigma T^4$ jika $\\varepsilon>0$. Untuk reflektor sempurna ($\\varepsilon=0$), neraca radiasi saja tidak menentukan suhu.",
          "hint": "Periksa apakah dinding melepas kalor lewat konduksi atau konveksi."
        }
      }
    ],
    "essayTasks": [
      {
        "id": "ht-m15-essay",
        "title": "Jelaskan alur tanpa menghitung ulang",
        "prompt": "Dua silinder sepusat memiliki luas berbeda. Apakah faktor pandangnya sama dua arah? Susun jawaban dengan KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, dan ANALYSIS. Gambar skema berlabel dan jelaskan keputusan yang paling rawan salah.",
        "sections": [
          "KNOWN",
          "FIND",
          "SCHEMATIC",
          "GIVEN DATA",
          "ENGINEERING MODELS",
          "ANALYSIS"
        ],
        "hints": [
          "Mulai dari besaran yang diketahui dan yang diminta.",
          "Jumlah sama dengan satu berlaku untuk selubung tertutup, termasuk bukaan yang dimodelkan sebagai permukaan. Permukaan cekung dapat melihat dirinya sendiri.",
          "Susun neraca, pilih hubungan bahan atau korelasi, lalu periksa hasil."
        ],
        "rubric": [
          {
            "id": "model",
            "label": "Model dan batas",
            "weight": 35,
            "fullCredit": "Jumlah sama dengan satu berlaku untuk selubung tertutup, termasuk bukaan yang dimodelkan sebagai permukaan. Permukaan cekung dapat melihat dirinya sendiri."
          },
          {
            "id": "reasoning",
            "label": "Alur alasan",
            "weight": 40,
            "fullCredit": "Untuk selubung tertutup dengan dua permukaan opak, difus, abu-abu, dan bersuhu seragam, $q=(\\sigma T_1^4-\\sigma T_2^4)/[(1-\\varepsilon_1)/(A_1\\varepsilon_1)+1/(A_1F_{12})+(1-\\varepsilon_2)/(A_2\\varepsilon_2)]$. Dinding adiabatik yang meradiasi ulang memenuhi $J=G=\\sigma T^4$ jika emisivitas positif. Reflektivitas saja belum menentukan suhunya."
          },
          {
            "id": "check",
            "label": "Pemeriksaan hasil",
            "weight": 25,
            "fullCredit": "Saya memeriksa jumlah faktor pandang dan neraca setiap permukaan."
          }
        ],
        "verifiedOutline": "**KNOWN.** Dua silinder sepusat memiliki luas berbeda. Apakah faktor pandangnya sama dua arah?\n\n**FIND.** Saya memeriksa jumlah faktor pandang dan neraca setiap permukaan.\n\n**SCHEMATIC.** Gunakan skema konsep pada materi, lalu tandai batas dan arah perpindahan.\n\n**GIVEN DATA.** Pakai hanya data pada kasus. Nyatakan data tambahan yang masih dibutuhkan.\n\n**ENGINEERING MODELS.** Jumlah sama dengan satu berlaku untuk selubung tertutup, termasuk bukaan yang dimodelkan sebagai permukaan. Permukaan cekung dapat melihat dirinya sendiri.\n\n**ANALYSIS.** Untuk selubung tertutup dengan dua permukaan opak, difus, abu-abu, dan bersuhu seragam, $q=(\\sigma T_1^4-\\sigma T_2^4)/[(1-\\varepsilon_1)/(A_1\\varepsilon_1)+1/(A_1F_{12})+(1-\\varepsilon_2)/(A_2\\varepsilon_2)]$. Dinding adiabatik yang meradiasi ulang memenuhi $J=G=\\sigma T^4$ jika emisivitas positif. Reflektivitas saja belum menentukan suhunya.\n\nUntuk dua pelat hitam besar, $F_{12}=1$ dan tahanan permukaan nol. Maka $q/A=\\sigma(T_1^4-T_2^4)$. Jika kedua suhu sama, kalor bersih nol meski masing-masing tetap memancarkan radiasi.\n\n[MS3103_PindahPanasMassa-15-2024.pdf](https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view)"
      }
    ]
  },
  {
    "id": "ht-m16-practice",
    "kind": "practice",
    "slug": "ht-m16-practice",
    "title": "Latih pilihan model",
    "difficulty": "menengah",
    "estimatedMinutes": 12,
    "tags": [
      "m16"
    ],
    "intro": "Jelaskan alasanmu sebelum membuka pembahasan. Rumus tersedia; fokus pada pilihan model dan syaratnya.",
    "questions": [
      {
        "id": "ht-m16-decision",
        "prompt": "Hambatan δ/D jauh lebih besar dari 1/ks. Perubahan mana yang paling langsung menaikkan fluks?",
        "options": [
          {
            "id": "o1",
            "label": "Kurangi ketebalan lapisan difusi.",
            "feedback": "Difusi membatasi laju pada kondisi ini. Mempercepat reaksi yang sudah cepat memberi dampak kecil."
          },
          {
            "id": "o2",
            "label": "Naikkan ks saja tanpa mengubah lapisan.",
            "feedback": "Periksa syarat model: Bentuk tahanan seri memakai difusi tunak 1D, D tetap, lapisan diam, spesies encer, dan reaksi orde satu. D bersatuan m²/s; ks bersatuan m/s.",
            "misconceptionTag": "ht-m16-assumption-1"
          },
          {
            "id": "o3",
            "label": "Hapus konsentrasi curah dari model.",
            "feedback": "Periksa syarat model: Bentuk tahanan seri memakai difusi tunak 1D, D tetap, lapisan diam, spesies encer, dan reaksi orde satu. D bersatuan m²/s; ks bersatuan m/s.",
            "misconceptionTag": "ht-m16-assumption-2"
          }
        ],
        "correctOptionId": "o1",
        "hint": "Bentuk tahanan seri memakai difusi tunak 1D, D tetap, lapisan diam, spesies encer, dan reaksi orde satu. D bersatuan m²/s; ks bersatuan m/s.",
        "explanation": "Difusi membatasi laju pada kondisi ini. Mempercepat reaksi yang sudah cepat memberi dampak kecil."
      },
      {
        "id": "ht-m16-error",
        "prompt": "Seorang teman menulis D dalam mol²/s lalu menggabungkannya dengan ketebalan dalam meter. Apa perbaikan pertama yang perlu kita lakukan?",
        "options": [
          {
            "id": "valid",
            "label": "Periksa sumber dan gunakan dimensi $D_{AB}$ dalam $\\mathrm{m^2/s}$ sebelum menghitung.",
            "feedback": "Dimensi difusivitas berasal dari perbandingan fluks dengan gradien konsentrasi."
          },
          {
            "id": "numbers",
            "label": "Pertahankan $\\mathrm{mol^2/s}$ karena fluks akhir memakai mol.",
            "feedback": "Pada $N_A^{\\prime\\prime}=-D_{AB}\\,dC_A/dx$, satuan mol sudah berasal dari konsentrasi.",
            "misconceptionTag": "ht-m16-model-error-1"
          },
          {
            "id": "round",
            "label": "Ubah ketebalan menjadi mol agar sesuai dengan satuan D yang tertulis.",
            "feedback": "Ketebalan adalah besaran panjang dan tidak dapat diubah menjadi jumlah zat.",
            "misconceptionTag": "ht-m16-model-error-2"
          }
        ],
        "correctOptionId": "valid",
        "explanation": "Fluks molar bersatuan $\\mathrm{mol/(m^2s)}$ dan gradien konsentrasi $\\mathrm{mol/m^4}$. Maka $D_{AB}$ bersatuan $\\mathrm{m^2/s}$. Sesudah itu $\\delta/D_{AB}$ dan $1/k_s$ sama-sama bersatuan $\\mathrm{s/m}$. Catat jika satuan sumber perlu dikoreksi.",
        "hint": "Bagi satuan fluks molar dengan satuan gradien konsentrasi."
      }
    ],
    "guidedTasks": [
      {
        "id": "ht-m16-guided",
        "mode": "spot-the-error",
        "title": "Periksa langkah teman",
        "prompt": "Temukan keputusan pertama yang tidak sah, lalu jelaskan perbaikannya.",
        "workSample": "Seorang teman menulis D dalam mol²/s lalu menggabungkannya dengan ketebalan dalam meter.",
        "question": {
          "id": "ht-m16-error",
          "prompt": "Seorang teman menulis D dalam mol²/s lalu menggabungkannya dengan ketebalan dalam meter. Apa perbaikan pertama yang perlu kita lakukan?",
          "options": [
            {
              "id": "valid",
              "label": "Periksa sumber dan gunakan dimensi $D_{AB}$ dalam $\\mathrm{m^2/s}$ sebelum menghitung.",
              "feedback": "Dimensi difusivitas berasal dari perbandingan fluks dengan gradien konsentrasi."
            },
            {
              "id": "numbers",
              "label": "Pertahankan $\\mathrm{mol^2/s}$ karena fluks akhir memakai mol.",
              "feedback": "Pada $N_A^{\\prime\\prime}=-D_{AB}\\,dC_A/dx$, satuan mol sudah berasal dari konsentrasi.",
              "misconceptionTag": "ht-m16-model-error-1"
            },
            {
              "id": "round",
              "label": "Ubah ketebalan menjadi mol agar sesuai dengan satuan D yang tertulis.",
              "feedback": "Ketebalan adalah besaran panjang dan tidak dapat diubah menjadi jumlah zat.",
              "misconceptionTag": "ht-m16-model-error-2"
            }
          ],
          "correctOptionId": "valid",
          "explanation": "Fluks molar bersatuan $\\mathrm{mol/(m^2s)}$ dan gradien konsentrasi $\\mathrm{mol/m^4}$. Maka $D_{AB}$ bersatuan $\\mathrm{m^2/s}$. Sesudah itu $\\delta/D_{AB}$ dan $1/k_s$ sama-sama bersatuan $\\mathrm{s/m}$. Catat jika satuan sumber perlu dikoreksi.",
          "hint": "Bagi satuan fluks molar dengan satuan gradien konsentrasi."
        }
      }
    ],
    "essayTasks": [
      {
        "id": "ht-m16-essay",
        "title": "Jelaskan alur tanpa menghitung ulang",
        "prompt": "Gas membawa zat ke permukaan yang bereaksi. Apa yang membatasi laju: difusi atau reaksi? Susun jawaban dengan KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, dan ANALYSIS. Gambar skema berlabel dan jelaskan keputusan yang paling rawan salah.",
        "sections": [
          "KNOWN",
          "FIND",
          "SCHEMATIC",
          "GIVEN DATA",
          "ENGINEERING MODELS",
          "ANALYSIS"
        ],
        "hints": [
          "Mulai dari besaran yang diketahui dan yang diminta.",
          "Bentuk tahanan seri memakai difusi tunak 1D, D tetap, lapisan diam, spesies encer, dan reaksi orde satu. D bersatuan m²/s; ks bersatuan m/s.",
          "Susun neraca, pilih hubungan bahan atau korelasi, lalu periksa hasil."
        ],
        "rubric": [
          {
            "id": "model",
            "label": "Model dan batas",
            "weight": 35,
            "fullCredit": "Bentuk tahanan seri memakai difusi tunak 1D, D tetap, lapisan diam, spesies encer, dan reaksi orde satu. D bersatuan m²/s; ks bersatuan m/s."
          },
          {
            "id": "reasoning",
            "label": "Alur alasan",
            "weight": 40,
            "fullCredit": "Untuk benda semi-tak hingga dengan kadar permukaan tetap, $(w-w_s)/(w_i-w_s)=\\operatorname{erf}[x/(2\\sqrt{D_{AB}t})]$. Gunakan dasar kadar yang sama pada semua w. Jika reaksi terjadi di volume, tambahkan suku reaksi ke persamaan difusi. Reaksi permukaan masuk sebagai syarat batas."
          },
          {
            "id": "check",
            "label": "Pemeriksaan hasil",
            "weight": 25,
            "fullCredit": "Saya membedakan reaksi di volume, reaksi permukaan, dan dasar konsentrasi."
          }
        ],
        "verifiedOutline": "**KNOWN.** Gas membawa zat ke permukaan yang bereaksi. Apa yang membatasi laju: difusi atau reaksi?\n\n**FIND.** Saya membedakan reaksi di volume, reaksi permukaan, dan dasar konsentrasi.\n\n**SCHEMATIC.** Gunakan skema konsep pada materi, lalu tandai batas dan arah perpindahan.\n\n**GIVEN DATA.** Pakai hanya data pada kasus. Nyatakan data tambahan yang masih dibutuhkan.\n\n**ENGINEERING MODELS.** Bentuk tahanan seri memakai difusi tunak 1D, D tetap, lapisan diam, spesies encer, dan reaksi orde satu. D bersatuan m²/s; ks bersatuan m/s.\n\n**ANALYSIS.** Untuk benda semi-tak hingga dengan kadar permukaan tetap, $(w-w_s)/(w_i-w_s)=\\operatorname{erf}[x/(2\\sqrt{D_{AB}t})]$. Gunakan dasar kadar yang sama pada semua w. Jika reaksi terjadi di volume, tambahkan suku reaksi ke persamaan difusi. Reaksi permukaan masuk sebagai syarat batas.\n\nJika $D=2\\times10^{-5}\\,\\mathrm{m^2/s}$, $\\delta=0.002\\,\\mathrm m$, $k_s=0.02\\,\\mathrm{m/s}$, dan $C_b=1\\,\\mathrm{mol/m^3}$, tahanan total 150 s/m. Maka $N_A^{\\prime\\prime}=0.00667\\,\\mathrm{mol/(m^2s)}$ dan $C_s=N_A^{\\prime\\prime}/k_s=0.333\\,\\mathrm{mol/m^3}$.\n\n[MS3103_PindahPanasMassa-16-2024.pdf](https://drive.google.com/file/d/1q9OIO0q-zSUeLsOAJS93Dwly-Q0Utgue/view)"
      }
    ]
  }
];

export const materialTranslations: Record<string, LessonTranslation> = {
  "ht-m01-material": {
    "title": "Heat transfer modes and energy balances",
    "tags": [
      "m01"
    ],
    "examHook": {
      "prompt": "An electric heater receives constant power. What tells us whether its temperature is still rising?",
      "targetOutcome": "Choose a model, explain its conditions, and check its result."
    },
    "body": "Start with the system boundary. Heat can enter or leave through conduction, convection, and radiation. The body can also store energy. **Steady state** means stored energy no longer changes with time. Temperatures can still differ between positions. We use an energy balance before choosing an equation for each heat path.",
    "keyFormula": {
      "label": "Main relation",
      "note": "Use one positive direction and the same system boundary for every term. Distinguish power in W, energy in J, and flux in W/m²."
    },
    "microUnits": [
      {
        "id": "ht-m01-model",
        "title": "Choose the model from the conditions",
        "intuition": "Start with the system boundary. Heat can enter or leave through conduction, convection, and radiation. The body can also store energy. **Steady state** means stored energy no longer changes with time. Temperatures can still differ between positions. We use an energy balance before choosing an equation for each heat path.",
        "formal": "$$\n\\frac{dE_{\\mathrm{st}}}{dt}=\\dot E_{\\mathrm{in}}-\\dot E_{\\mathrm{out}}+\\dot E_g\n$$",
        "validityBounds": "Use one positive direction and the same system boundary for every term. Distinguish power in W, energy in J, and flux in W/m².",
        "decisionCheck": {
          "prompt": "A heater receives 100 W and loses 80 W. Which model decision is correct?",
          "options": [
            {
              "id": "o1",
              "label": "Include energy storage at 20 W.",
              "feedback": "Constant power does not establish steady state. The 20 W difference increases the body’s energy."
            },
            {
              "id": "o2",
              "label": "Assume steady state because power is constant.",
              "feedback": "Check the model conditions: Use one positive direction and the same system boundary for every term. Distinguish power in W, energy in J, and flux in W/m²."
            },
            {
              "id": "o3",
              "label": "Set all temperatures equal.",
              "feedback": "Check the model conditions: Use one positive direction and the same system boundary for every term. Distinguish power in W, energy in J, and flux in W/m²."
            }
          ],
          "hint": "Use one positive direction and the same system boundary for every term. Distinguish power in W, energy in J, and flux in W/m².",
          "explanation": "Constant power does not establish steady state. The 20 W difference increases the body’s energy."
        }
      },
      {
        "id": "ht-m01-limits",
        "title": "Choose a law for each heat path",
        "intuition": "Conduction follows $q_x=-kA\\,dT/dx$. Convection uses $q=hA(T_s-T_\\infty)$. For a small opaque gray surface in large isothermal surroundings, $q_{rad}=\\varepsilon\\sigma A(T_s^4-T_{sur}^4)$. Use kelvin in fourth powers. All three paths can act together.",
        "formal": "Here, $dE_{st}/dt=100-80=20\\,\\mathrm W$. For a uniform body with $mc_p=400\\,\\mathrm{J/K}$, $dT/dt=20/400=0.05\\,\\mathrm{K/s}$. This rate applies while heat loss remains 80 W.",
        "validityBounds": "Use one positive direction and the same system boundary for every term. Distinguish power in W, energy in J, and flux in W/m²."
      }
    ],
    "derivations": [
      {
        "id": "ht-m01-flow",
        "title": "Working sequence and checks",
        "content": "1. Identify the system and target quantities.\n2. List data, units, and sources.\n3. Choose a model and test its conditions.\n4. Write the symbolic relation before substitution.\n5. Check dimensions, direction, and limiting behavior.\n\nEquations and model conditions follow [MS3103_PindahPanasMassa-01-2024.pdf](https://drive.google.com/file/d/1mSlCMrvIbX9KFtY8jUklDWO2EHq75Brr/view)."
      }
    ],
    "checkpoints": [
      "I can distinguish power, heat flux, and stored energy.",
      "I can explain the model choice before entering numbers."
    ],
    "simulation": {
      "title": "Concept schematic",
      "caption": "Concept schematic, not to scale. Learning example values are not exam data.",
      "params": []
    }
  },
  "ht-m01-practice": {
    "title": "Practice model choices",
    "tags": [
      "m01"
    ],
    "intro": "Explain your reasoning before opening the solution. Equations are available; focus on model choice and its conditions.",
    "questions": [
      {
        "id": "ht-m01-decision",
        "prompt": "A heater receives 100 W and loses 80 W. Which model decision is correct?",
        "options": [
          {
            "id": "o1",
            "label": "Include energy storage at 20 W.",
            "feedback": "Constant power does not establish steady state. The 20 W difference increases the body’s energy."
          },
          {
            "id": "o2",
            "label": "Assume steady state because power is constant.",
            "feedback": "Check the model conditions: Use one positive direction and the same system boundary for every term. Distinguish power in W, energy in J, and flux in W/m²."
          },
          {
            "id": "o3",
            "label": "Set all temperatures equal.",
            "feedback": "Check the model conditions: Use one positive direction and the same system boundary for every term. Distinguish power in W, energy in J, and flux in W/m²."
          }
        ],
        "hint": "Use one positive direction and the same system boundary for every term. Distinguish power in W, energy in J, and flux in W/m².",
        "explanation": "Constant power does not establish steady state. The 20 W difference increases the body’s energy."
      },
      {
        "id": "ht-m01-error",
        "prompt": "A classmate removes storage merely because heater power stays constant. What should we correct first?",
        "options": [
          {
            "id": "valid",
            "label": "Keep $dE_{st}/dt=P_{in}-q_{out}$ until the balance shows zero storage.",
            "feedback": "Constant input power can still increase stored energy when output power is smaller."
          },
          {
            "id": "numbers",
            "label": "Remove $dE_{st}/dt$ as soon as $P_{in}$ is constant, even if $q_{out}$ differs.",
            "feedback": "Steady state requires balanced input and output; constant input alone is insufficient."
          },
          {
            "id": "round",
            "label": "Replace storage with $P_{in}+q_{out}$.",
            "feedback": "Outgoing heat reduces stored energy, so its sign must be negative."
          }
        ],
        "explanation": "The balance gives $dE_{st}/dt=P_{in}-q_{out}$. A positive result means stored energy increases. For a uniform body with constant $m$ and $c_p$, temperature rises at $(P_{in}-q_{out})/(mc_p)$ per second.",
        "hint": "Compare the input and output rates at the same instant."
      }
    ],
    "guidedTasks": [
      {
        "id": "ht-m01-guided",
        "title": "Check a classmate’s step",
        "prompt": "Find the first invalid decision, then explain its correction.",
        "workSample": "A classmate removes storage merely because heater power stays constant.",
        "question": {
          "prompt": "A classmate removes storage merely because heater power stays constant. What should we correct first?",
          "options": [
            {
              "id": "valid",
              "label": "Keep $dE_{st}/dt=P_{in}-q_{out}$ until the balance shows zero storage.",
              "feedback": "Constant input power can still increase stored energy when output power is smaller."
            },
            {
              "id": "numbers",
              "label": "Remove $dE_{st}/dt$ as soon as $P_{in}$ is constant, even if $q_{out}$ differs.",
              "feedback": "Steady state requires balanced input and output; constant input alone is insufficient."
            },
            {
              "id": "round",
              "label": "Replace storage with $P_{in}+q_{out}$.",
              "feedback": "Outgoing heat reduces stored energy, so its sign must be negative."
            }
          ],
          "explanation": "The balance gives $dE_{st}/dt=P_{in}-q_{out}$. A positive result means stored energy increases. For a uniform body with constant $m$ and $c_p$, temperature rises at $(P_{in}-q_{out})/(mc_p)$ per second.",
          "hint": "Compare the input and output rates at the same instant."
        }
      }
    ],
    "essayTasks": [
      {
        "id": "ht-m01-essay",
        "title": "Explain the approach without recalculating",
        "prompt": "An electric heater receives constant power. What tells us whether its temperature is still rising? Organize your response as KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, and ANALYSIS. Draw a labeled schematic and explain the most error-prone decision.",
        "sections": [
          "KNOWN",
          "FIND",
          "SCHEMATIC",
          "GIVEN DATA",
          "ENGINEERING MODELS",
          "ANALYSIS"
        ],
        "hints": [
          "Start with the known and requested quantities.",
          "Use one positive direction and the same system boundary for every term. Distinguish power in W, energy in J, and flux in W/m².",
          "Write the balance, choose the constitutive relation or correlation, then check the result."
        ],
        "rubric": [
          {
            "id": "model",
            "label": "Model and boundaries",
            "fullCredit": "Use one positive direction and the same system boundary for every term. Distinguish power in W, energy in J, and flux in W/m²."
          },
          {
            "id": "reasoning",
            "label": "Reasoning",
            "fullCredit": "Conduction follows $q_x=-kA\\,dT/dx$. Convection uses $q=hA(T_s-T_\\infty)$. For a small opaque gray surface in large isothermal surroundings, $q_{rad}=\\varepsilon\\sigma A(T_s^4-T_{sur}^4)$. Use kelvin in fourth powers. All three paths can act together."
          },
          {
            "id": "check",
            "label": "Result check",
            "fullCredit": "I can distinguish power, heat flux, and stored energy."
          }
        ],
        "verifiedOutline": "**KNOWN.** An electric heater receives constant power. What tells us whether its temperature is still rising?\n\n**FIND.** I can distinguish power, heat flux, and stored energy.\n\n**SCHEMATIC.** Use the lesson’s concept schematic, then label boundaries and transfer directions.\n\n**GIVEN DATA.** Use only the case data. Identify any additional data still needed.\n\n**ENGINEERING MODELS.** Use one positive direction and the same system boundary for every term. Distinguish power in W, energy in J, and flux in W/m².\n\n**ANALYSIS.** Conduction follows $q_x=-kA\\,dT/dx$. Convection uses $q=hA(T_s-T_\\infty)$. For a small opaque gray surface in large isothermal surroundings, $q_{rad}=\\varepsilon\\sigma A(T_s^4-T_{sur}^4)$. Use kelvin in fourth powers. All three paths can act together.\n\nHere, $dE_{st}/dt=100-80=20\\,\\mathrm W$. For a uniform body with $mc_p=400\\,\\mathrm{J/K}$, $dT/dt=20/400=0.05\\,\\mathrm{K/s}$. This rate applies while heat loss remains 80 W.\n\n[MS3103_PindahPanasMassa-01-2024.pdf](https://drive.google.com/file/d/1mSlCMrvIbX9KFtY8jUklDWO2EHq75Brr/view)"
      }
    ]
  },
  "ht-m02-material": {
    "title": "The conduction equation and boundary conditions",
    "tags": [
      "m02"
    ],
    "examHook": {
      "prompt": "A sphere generates heat throughout its volume. Why is its temperature profile not linear?",
      "targetOutcome": "Choose a model, explain its conditions, and check its result."
    },
    "body": "Conduction links the temperature gradient to heat flux. **Conductivity** $k$ describes how readily a material conducts heat. **Diffusivity** $\\alpha=k/(\\rho c_p)$ compares conduction with energy storage. A balance on a small element gives the temperature equation. Remove a term only after stating why it vanishes.",
    "keyFormula": {
      "label": "Main relation",
      "note": "The form $k\\nabla^2T$ requires spatially constant k. Spherical or cylindrical coordinates change the spatial derivative."
    },
    "microUnits": [
      {
        "id": "ht-m02-model",
        "title": "Choose the model from the conditions",
        "intuition": "Conduction links the temperature gradient to heat flux. **Conductivity** $k$ describes how readily a material conducts heat. **Diffusivity** $\\alpha=k/(\\rho c_p)$ compares conduction with energy storage. A balance on a small element gives the temperature equation. Remove a term only after stating why it vanishes.",
        "formal": "$$\n\\nabla\\!\\cdot(k\\nabla T)+\\dot q_v=\\rho c_p\\frac{\\partial T}{\\partial t}\n$$",
        "validityBounds": "The form $k\\nabla^2T$ requires spatially constant k. Spherical or cylindrical coordinates change the spatial derivative.",
        "decisionCheck": {
          "prompt": "A steady sphere generates heat uniformly. Which term can we remove?",
          "options": [
            {
              "id": "o1",
              "label": "The time derivative of temperature.",
              "feedback": "Steady state removes time variation. Generation and spatial gradients still determine temperature."
            },
            {
              "id": "o2",
              "label": "Heat generation.",
              "feedback": "Check the model conditions: The form $k\\nabla^2T$ requires spatially constant k. Spherical or cylindrical coordinates change the spatial derivative."
            },
            {
              "id": "o3",
              "label": "Every temperature derivative.",
              "feedback": "Check the model conditions: The form $k\\nabla^2T$ requires spatially constant k. Spherical or cylindrical coordinates change the spatial derivative."
            }
          ],
          "hint": "The form $k\\nabla^2T$ requires spatially constant k. Spherical or cylindrical coordinates change the spatial derivative.",
          "explanation": "Steady state removes time variation. Generation and spatial gradients still determine temperature."
        }
      },
      {
        "id": "ht-m02-limits",
        "title": "Specify the conditions that close the problem",
        "intuition": "A specified temperature gives $T=T_s$. A specified flux gives $-k\\partial T/\\partial n=q_s^{\\prime\\prime}$. Convection gives $-k\\partial T/\\partial n=h(T_s-T_\\infty)$. At symmetry, the normal gradient is zero. A transient problem also needs an initial temperature.",
        "formal": "For a sphere with constant k, integrating the balance gives $T(r)=T_s+\\dot q_v(R^2-r^2)/(6k)$. With $R=0.05\\,\\mathrm m$, $\\dot q_v=10^5\\,\\mathrm{W/m^3}$, and $k=10\\,\\mathrm{W/(mK)}$, the center is 4.17 K hotter than the surface. These values illustrate the learning example.",
        "validityBounds": "The form $k\\nabla^2T$ requires spatially constant k. Spherical or cylindrical coordinates change the spatial derivative."
      }
    ],
    "derivations": [
      {
        "id": "ht-m02-flow",
        "title": "Working sequence and checks",
        "content": "1. Identify the system and target quantities.\n2. List data, units, and sources.\n3. Choose a model and test its conditions.\n4. Write the symbolic relation before substitution.\n5. Check dimensions, direction, and limiting behavior.\n\nEquations and model conditions follow [MS3103_PindahPanasMassa-02-2024.pdf](https://drive.google.com/file/d/1iZwq7F3BhSnLhFCKE_Gm7meH3uBhe9pk/view)."
      }
    ],
    "checkpoints": [
      "I can choose coordinates, boundary conditions, and initial conditions.",
      "I can explain the model choice before entering numbers."
    ],
    "simulation": {
      "title": "Concept schematic",
      "caption": "Concept schematic, not to scale. Learning example values are not exam data.",
      "params": []
    }
  },
  "ht-m02-practice": {
    "title": "Practice model choices",
    "tags": [
      "m02"
    ],
    "intro": "Explain your reasoning before opening the solution. Equations are available; focus on model choice and its conditions.",
    "questions": [
      {
        "id": "ht-m02-decision",
        "prompt": "A steady sphere generates heat uniformly. Which term can we remove?",
        "options": [
          {
            "id": "o1",
            "label": "The time derivative of temperature.",
            "feedback": "Steady state removes time variation. Generation and spatial gradients still determine temperature."
          },
          {
            "id": "o2",
            "label": "Heat generation.",
            "feedback": "Check the model conditions: The form $k\\nabla^2T$ requires spatially constant k. Spherical or cylindrical coordinates change the spatial derivative."
          },
          {
            "id": "o3",
            "label": "Every temperature derivative.",
            "feedback": "Check the model conditions: The form $k\\nabla^2T$ requires spatially constant k. Spherical or cylindrical coordinates change the spatial derivative."
          }
        ],
        "hint": "The form $k\\nabla^2T$ requires spatially constant k. Spherical or cylindrical coordinates change the spatial derivative.",
        "explanation": "Steady state removes time variation. Generation and spatial gradients still determine temperature."
      },
      {
        "id": "ht-m02-error",
        "prompt": "A classmate uses d²T/dr²=0 for a steady sphere with heat generation. What should we correct first?",
        "options": [
          {
            "id": "numbers",
            "label": "Use $d^2T/dr^2+\\dot q_v/k=0$ without the spherical geometry factor.",
            "feedback": "That equation is the 1D plane-wall form. Spherical area increases as $4\\pi r^2$."
          },
          {
            "id": "round",
            "label": "Use $r^{-2}d(r^2dT/dr)/dr=0$ because the sphere is steady.",
            "feedback": "Steady state removes the time term, not the specified heat generation."
          },
          {
            "id": "valid",
            "label": "Use $r^{-2}d(r^2dT/dr)/dr+\\dot q_v/k=0$ for constant $k$.",
            "feedback": "This equation retains both the radius-dependent area and internal heat generation."
          }
        ],
        "explanation": "For a steady sphere with uniform generation, $k\\,r^{-2}d(r^2dT/dr)/dr+\\dot q_v=0$. Symmetry gives $dT/dr=0$ at the center; the surface temperature supplies the second boundary condition. The resulting profile is quadratic in $r$.",
        "hint": "Apply an energy balance to a thin spherical shell."
      }
    ],
    "guidedTasks": [
      {
        "id": "ht-m02-guided",
        "title": "Check a classmate’s step",
        "prompt": "Find the first invalid decision, then explain its correction.",
        "workSample": "A classmate uses d²T/dr²=0 for a steady sphere with heat generation.",
        "question": {
          "prompt": "A classmate uses d²T/dr²=0 for a steady sphere with heat generation. What should we correct first?",
          "options": [
            {
              "id": "numbers",
              "label": "Use $d^2T/dr^2+\\dot q_v/k=0$ without the spherical geometry factor.",
              "feedback": "That equation is the 1D plane-wall form. Spherical area increases as $4\\pi r^2$."
            },
            {
              "id": "round",
              "label": "Use $r^{-2}d(r^2dT/dr)/dr=0$ because the sphere is steady.",
              "feedback": "Steady state removes the time term, not the specified heat generation."
            },
            {
              "id": "valid",
              "label": "Use $r^{-2}d(r^2dT/dr)/dr+\\dot q_v/k=0$ for constant $k$.",
              "feedback": "This equation retains both the radius-dependent area and internal heat generation."
            }
          ],
          "explanation": "For a steady sphere with uniform generation, $k\\,r^{-2}d(r^2dT/dr)/dr+\\dot q_v=0$. Symmetry gives $dT/dr=0$ at the center; the surface temperature supplies the second boundary condition. The resulting profile is quadratic in $r$.",
          "hint": "Apply an energy balance to a thin spherical shell."
        }
      }
    ],
    "essayTasks": [
      {
        "id": "ht-m02-essay",
        "title": "Explain the approach without recalculating",
        "prompt": "A sphere generates heat throughout its volume. Why is its temperature profile not linear? Organize your response as KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, and ANALYSIS. Draw a labeled schematic and explain the most error-prone decision.",
        "sections": [
          "KNOWN",
          "FIND",
          "SCHEMATIC",
          "GIVEN DATA",
          "ENGINEERING MODELS",
          "ANALYSIS"
        ],
        "hints": [
          "Start with the known and requested quantities.",
          "The form $k\\nabla^2T$ requires spatially constant k. Spherical or cylindrical coordinates change the spatial derivative.",
          "Write the balance, choose the constitutive relation or correlation, then check the result."
        ],
        "rubric": [
          {
            "id": "model",
            "label": "Model and boundaries",
            "fullCredit": "The form $k\\nabla^2T$ requires spatially constant k. Spherical or cylindrical coordinates change the spatial derivative."
          },
          {
            "id": "reasoning",
            "label": "Reasoning",
            "fullCredit": "A specified temperature gives $T=T_s$. A specified flux gives $-k\\partial T/\\partial n=q_s^{\\prime\\prime}$. Convection gives $-k\\partial T/\\partial n=h(T_s-T_\\infty)$. At symmetry, the normal gradient is zero. A transient problem also needs an initial temperature."
          },
          {
            "id": "check",
            "label": "Result check",
            "fullCredit": "I can choose coordinates, boundary conditions, and initial conditions."
          }
        ],
        "verifiedOutline": "**KNOWN.** A sphere generates heat throughout its volume. Why is its temperature profile not linear?\n\n**FIND.** I can choose coordinates, boundary conditions, and initial conditions.\n\n**SCHEMATIC.** Use the lesson’s concept schematic, then label boundaries and transfer directions.\n\n**GIVEN DATA.** Use only the case data. Identify any additional data still needed.\n\n**ENGINEERING MODELS.** The form $k\\nabla^2T$ requires spatially constant k. Spherical or cylindrical coordinates change the spatial derivative.\n\n**ANALYSIS.** A specified temperature gives $T=T_s$. A specified flux gives $-k\\partial T/\\partial n=q_s^{\\prime\\prime}$. Convection gives $-k\\partial T/\\partial n=h(T_s-T_\\infty)$. At symmetry, the normal gradient is zero. A transient problem also needs an initial temperature.\n\nFor a sphere with constant k, integrating the balance gives $T(r)=T_s+\\dot q_v(R^2-r^2)/(6k)$. With $R=0.05\\,\\mathrm m$, $\\dot q_v=10^5\\,\\mathrm{W/m^3}$, and $k=10\\,\\mathrm{W/(mK)}$, the center is 4.17 K hotter than the surface. These values illustrate the learning example.\n\n[MS3103_PindahPanasMassa-02-2024.pdf](https://drive.google.com/file/d/1iZwq7F3BhSnLhFCKE_Gm7meH3uBhe9pk/view)"
      }
    ]
  },
  "ht-m03-material": {
    "title": "Steady conduction and thermal resistance",
    "tags": [
      "m03"
    ],
    "examHook": {
      "prompt": "Heat crosses several layers and two convecting surfaces. Which area belongs in each resistance?",
      "targetOutcome": "Choose a model, explain its conditions, and check its result."
    },
    "body": "In steady conduction without generation, the heat rate stays the same along a series path. Each layer adds a temperature drop of $qR$. **Thermal resistance** links temperature difference to heat rate. We choose resistance from the geometry, then add convection and contact resistance when needed.",
    "keyFormula": {
      "label": "Main relation",
      "note": "Series paths share one heat rate. Parallel paths share one temperature difference. A simple resistance equation does not directly include internal generation."
    },
    "microUnits": [
      {
        "id": "ht-m03-model",
        "title": "Choose the model from the conditions",
        "intuition": "In steady conduction without generation, the heat rate stays the same along a series path. Each layer adds a temperature drop of $qR$. **Thermal resistance** links temperature difference to heat rate. We choose resistance from the geometry, then add convection and contact resistance when needed.",
        "formal": "$$\nq=\\frac{T_{\\infty,1}-T_{\\infty,2}}{\\sum R},\\qquad R_{\\mathrm{wall}}=\\frac{L}{kA},\\quad R_{\\mathrm{cyl}}=\\frac{\\ln(r_o/r_i)}{2\\pi kL}\n$$",
        "validityBounds": "Series paths share one heat rate. Parallel paths share one temperature difference. A simple resistance equation does not directly include internal generation.",
        "decisionCheck": {
          "prompt": "A steady cylinder without generation has twice the inner radius at its outer surface. What happens to outer flux?",
          "options": [
            {
              "id": "o1",
              "label": "Half the inner flux because area doubles.",
              "feedback": "Flux divides heat rate by area. Cylindrical area is proportional to radius."
            },
            {
              "id": "o2",
              "label": "Equal because q is constant.",
              "feedback": "Check the model conditions: Series paths share one heat rate. Parallel paths share one temperature difference. A simple resistance equation does not directly include internal generation."
            },
            {
              "id": "o3",
              "label": "Twice the inner flux.",
              "feedback": "Check the model conditions: Series paths share one heat rate. Parallel paths share one temperature difference. A simple resistance equation does not directly include internal generation."
            }
          ],
          "hint": "Series paths share one heat rate. Parallel paths share one temperature difference. A simple resistance equation does not directly include internal generation.",
          "explanation": "Flux divides heat rate by area. Cylindrical area is proportional to radius."
        }
      },
      {
        "id": "ht-m03-limits",
        "title": "Distinguish heat rate from flux",
        "intuition": "In a cylinder, area $2\\pi rL$ changes with radius. Thus q is constant but $q^{\\prime\\prime}=q/(2\\pi rL)$ varies. For a sphere, $R=(1/r_i-1/r_o)/(4\\pi k)$. With generation, use a local balance to find how q changes with position.",
        "formal": "An example wall has $L=0.1\\,\\mathrm m$, $k=0.5\\,\\mathrm{W/(mK)}$, $A=2\\,\\mathrm{m^2}$, and a 30 K difference. Its resistance is $0.1/(0.5\\times2)=0.1\\,\\mathrm{K/W}$. Thus $q=300\\,\\mathrm W$ and $q^{\\prime\\prime}=150\\,\\mathrm{W/m^2}$.",
        "validityBounds": "Series paths share one heat rate. Parallel paths share one temperature difference. A simple resistance equation does not directly include internal generation."
      }
    ],
    "derivations": [
      {
        "id": "ht-m03-flow",
        "title": "Working sequence and checks",
        "content": "1. Identify the system and target quantities.\n2. List data, units, and sources.\n3. Choose a model and test its conditions.\n4. Write the symbolic relation before substitution.\n5. Check dimensions, direction, and limiting behavior.\n\nEquations and model conditions follow [MS3103_PindahPanasMassa-03-2024.pdf](https://drive.google.com/file/d/1x9U7vk7bppXVYTHDQwgng8oFso4-jcFk/view)."
      }
    ],
    "checkpoints": [
      "I can choose the area and geometry for each resistance.",
      "I can explain the model choice before entering numbers."
    ],
    "simulation": {
      "title": "Concept schematic",
      "caption": "Concept schematic, not to scale. Learning example values are not exam data.",
      "params": []
    }
  },
  "ht-m03-practice": {
    "title": "Practice model choices",
    "tags": [
      "m03"
    ],
    "intro": "Explain your reasoning before opening the solution. Equations are available; focus on model choice and its conditions.",
    "questions": [
      {
        "id": "ht-m03-decision",
        "prompt": "A steady cylinder without generation has twice the inner radius at its outer surface. What happens to outer flux?",
        "options": [
          {
            "id": "o1",
            "label": "Half the inner flux because area doubles.",
            "feedback": "Flux divides heat rate by area. Cylindrical area is proportional to radius."
          },
          {
            "id": "o2",
            "label": "Equal because q is constant.",
            "feedback": "Check the model conditions: Series paths share one heat rate. Parallel paths share one temperature difference. A simple resistance equation does not directly include internal generation."
          },
          {
            "id": "o3",
            "label": "Twice the inner flux.",
            "feedback": "Check the model conditions: Series paths share one heat rate. Parallel paths share one temperature difference. A simple resistance equation does not directly include internal generation."
          }
        ],
        "hint": "Series paths share one heat rate. Parallel paths share one temperature difference. A simple resistance equation does not directly include internal generation.",
        "explanation": "Flux divides heat rate by area. Cylindrical area is proportional to radius."
      },
      {
        "id": "ht-m03-error",
        "prompt": "A classmate adds parallel-layer resistances as though they were in series. What should we correct first?",
        "options": [
          {
            "id": "round",
            "label": "Use $R_{eq}=(R_1+R_2)/2$ because there are two paths.",
            "feedback": "The arithmetic mean does not satisfy the sum of the two heat rates."
          },
          {
            "id": "valid",
            "label": "Use $1/R_{eq}=1/R_1+1/R_2$ because both paths share the same temperature difference.",
            "feedback": "Heat divides between the paths: $q=q_1+q_2=\\Delta T(1/R_1+1/R_2)$."
          },
          {
            "id": "numbers",
            "label": "Use $R_{eq}=R_1+R_2$ because heat still has to cross material.",
            "feedback": "Adding resistances applies when heat crosses them in sequence."
          }
        ],
        "explanation": "Parallel resistances share their endpoint temperatures. Since $q_j=\\Delta T/R_j$ and $q=q_1+q_2$, $1/R_{eq}=1/R_1+1/R_2$. With positive resistances, $R_{eq}$ is smaller than either resistance.",
        "hint": "Identify the shared quantity: heat rate or temperature difference."
      }
    ],
    "guidedTasks": [
      {
        "id": "ht-m03-guided",
        "title": "Check a classmate’s step",
        "prompt": "Find the first invalid decision, then explain its correction.",
        "workSample": "A classmate adds parallel-layer resistances as though they were in series.",
        "question": {
          "prompt": "A classmate adds parallel-layer resistances as though they were in series. What should we correct first?",
          "options": [
            {
              "id": "round",
              "label": "Use $R_{eq}=(R_1+R_2)/2$ because there are two paths.",
              "feedback": "The arithmetic mean does not satisfy the sum of the two heat rates."
            },
            {
              "id": "valid",
              "label": "Use $1/R_{eq}=1/R_1+1/R_2$ because both paths share the same temperature difference.",
              "feedback": "Heat divides between the paths: $q=q_1+q_2=\\Delta T(1/R_1+1/R_2)$."
            },
            {
              "id": "numbers",
              "label": "Use $R_{eq}=R_1+R_2$ because heat still has to cross material.",
              "feedback": "Adding resistances applies when heat crosses them in sequence."
            }
          ],
          "explanation": "Parallel resistances share their endpoint temperatures. Since $q_j=\\Delta T/R_j$ and $q=q_1+q_2$, $1/R_{eq}=1/R_1+1/R_2$. With positive resistances, $R_{eq}$ is smaller than either resistance.",
          "hint": "Identify the shared quantity: heat rate or temperature difference."
        }
      }
    ],
    "essayTasks": [
      {
        "id": "ht-m03-essay",
        "title": "Explain the approach without recalculating",
        "prompt": "Heat crosses several layers and two convecting surfaces. Which area belongs in each resistance? Organize your response as KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, and ANALYSIS. Draw a labeled schematic and explain the most error-prone decision.",
        "sections": [
          "KNOWN",
          "FIND",
          "SCHEMATIC",
          "GIVEN DATA",
          "ENGINEERING MODELS",
          "ANALYSIS"
        ],
        "hints": [
          "Start with the known and requested quantities.",
          "Series paths share one heat rate. Parallel paths share one temperature difference. A simple resistance equation does not directly include internal generation.",
          "Write the balance, choose the constitutive relation or correlation, then check the result."
        ],
        "rubric": [
          {
            "id": "model",
            "label": "Model and boundaries",
            "fullCredit": "Series paths share one heat rate. Parallel paths share one temperature difference. A simple resistance equation does not directly include internal generation."
          },
          {
            "id": "reasoning",
            "label": "Reasoning",
            "fullCredit": "In a cylinder, area $2\\pi rL$ changes with radius. Thus q is constant but $q^{\\prime\\prime}=q/(2\\pi rL)$ varies. For a sphere, $R=(1/r_i-1/r_o)/(4\\pi k)$. With generation, use a local balance to find how q changes with position."
          },
          {
            "id": "check",
            "label": "Result check",
            "fullCredit": "I can choose the area and geometry for each resistance."
          }
        ],
        "verifiedOutline": "**KNOWN.** Heat crosses several layers and two convecting surfaces. Which area belongs in each resistance?\n\n**FIND.** I can choose the area and geometry for each resistance.\n\n**SCHEMATIC.** Use the lesson’s concept schematic, then label boundaries and transfer directions.\n\n**GIVEN DATA.** Use only the case data. Identify any additional data still needed.\n\n**ENGINEERING MODELS.** Series paths share one heat rate. Parallel paths share one temperature difference. A simple resistance equation does not directly include internal generation.\n\n**ANALYSIS.** In a cylinder, area $2\\pi rL$ changes with radius. Thus q is constant but $q^{\\prime\\prime}=q/(2\\pi rL)$ varies. For a sphere, $R=(1/r_i-1/r_o)/(4\\pi k)$. With generation, use a local balance to find how q changes with position.\n\nAn example wall has $L=0.1\\,\\mathrm m$, $k=0.5\\,\\mathrm{W/(mK)}$, $A=2\\,\\mathrm{m^2}$, and a 30 K difference. Its resistance is $0.1/(0.5\\times2)=0.1\\,\\mathrm{K/W}$. Thus $q=300\\,\\mathrm W$ and $q^{\\prime\\prime}=150\\,\\mathrm{W/m^2}$.\n\n[MS3103_PindahPanasMassa-03-2024.pdf](https://drive.google.com/file/d/1x9U7vk7bppXVYTHDQwgng8oFso4-jcFk/view)"
      }
    ]
  },
  "ht-m04-material": {
    "title": "Critical insulation and fins",
    "tags": [
      "m04"
    ],
    "examHook": {
      "prompt": "Why can adding plastic lower the temperature of a constant-power wire?",
      "targetOutcome": "Choose a model, explain its conditions, and check its result."
    },
    "body": "Cylindrical insulation increases conduction resistance while enlarging the convecting area. Below the **critical radius**, convection resistance falls by more. For a constant-power source, lower total resistance lowers source temperature. For a fixed source temperature, lower resistance increases heat transfer. Check what stays fixed before interpreting the result.",
    "keyFormula": {
      "label": "Main relation",
      "note": "These results assume constant k and h with convection at the outer surface. Critical radius is not insulation thickness."
    },
    "microUnits": [
      {
        "id": "ht-m04-model",
        "title": "Choose the model from the conditions",
        "intuition": "Cylindrical insulation increases conduction resistance while enlarging the convecting area. Below the **critical radius**, convection resistance falls by more. For a constant-power source, lower total resistance lowers source temperature. For a fixed source temperature, lower resistance increases heat transfer. Check what stays fixed before interpreting the result.",
        "formal": "$$\nr_{\\mathrm{cr,cyl}}=\\frac{k}{h},\\qquad r_{\\mathrm{cr,sph}}=\\frac{2k}{h}\n$$",
        "validityBounds": "These results assume constant k and h with convection at the outer surface. Critical radius is not insulation thickness.",
        "decisionCheck": {
          "prompt": "A constant-power wire gains insulation below the critical radius. What changes?",
          "options": [
            {
              "id": "o1",
              "label": "Wire temperature drops while steady heat output stays fixed.",
              "feedback": "The balance fixes q at electrical power. Changing resistance changes the required temperature difference."
            },
            {
              "id": "o2",
              "label": "Steady heat output must increase.",
              "feedback": "Check the model conditions: These results assume constant k and h with convection at the outer surface. Critical radius is not insulation thickness."
            },
            {
              "id": "o3",
              "label": "Wire temperature always rises.",
              "feedback": "Check the model conditions: These results assume constant k and h with convection at the outer surface. Critical radius is not insulation thickness."
            }
          ],
          "hint": "These results assume constant k and h with convection at the outer surface. Critical radius is not insulation thickness.",
          "explanation": "The balance fixes q at electrical power. Changing resistance changes the required temperature difference."
        }
      },
      {
        "id": "ht-m04-limits",
        "title": "A fin adds area with a nonuniform temperature",
        "intuition": "A fin receives heat at its base and loses heat along its surface. For a constant section, $m=\\sqrt{hP/(kA_c)}$. An insulated tip gives $q_f=\\sqrt{hPkA_c}\\,(T_b-T_\\infty)\\tanh(mL)$. Efficiency compares actual heat transfer with the value if the whole fin stayed at base temperature.",
        "formal": "With $k=0.15\\,\\mathrm{W/(mK)}$ and $h=24\\,\\mathrm{W/(m^2K)}$, $r_{cr}=6.25\\,\\mathrm{mm}$. A wire of radius 1 mm reaches that radius with 5.25 mm insulation. We subtract the initial radius rather than treating 6.25 mm as thickness.",
        "validityBounds": "These results assume constant k and h with convection at the outer surface. Critical radius is not insulation thickness."
      }
    ],
    "derivations": [
      {
        "id": "ht-m04-flow",
        "title": "Working sequence and checks",
        "content": "1. Identify the system and target quantities.\n2. List data, units, and sources.\n3. Choose a model and test its conditions.\n4. Write the symbolic relation before substitution.\n5. Check dimensions, direction, and limiting behavior.\n\nEquations and model conditions follow [MS3103_PindahPanasMassa-04-2024.pdf](https://drive.google.com/file/d/16d3073PhC1jmYB1yg-hmPnDdY7aWtiyP/view)."
      }
    ],
    "checkpoints": [
      "I distinguish fixed temperature, fixed power, radius, and thickness.",
      "I can explain the model choice before entering numbers."
    ],
    "simulation": {
      "title": "Concept schematic",
      "caption": "Concept schematic, not to scale. Learning example values are not exam data.",
      "params": []
    }
  },
  "ht-m04-practice": {
    "title": "Practice model choices",
    "tags": [
      "m04"
    ],
    "intro": "Explain your reasoning before opening the solution. Equations are available; focus on model choice and its conditions.",
    "questions": [
      {
        "id": "ht-m04-decision",
        "prompt": "A constant-power wire gains insulation below the critical radius. What changes?",
        "options": [
          {
            "id": "o1",
            "label": "Wire temperature drops while steady heat output stays fixed.",
            "feedback": "The balance fixes q at electrical power. Changing resistance changes the required temperature difference."
          },
          {
            "id": "o2",
            "label": "Steady heat output must increase.",
            "feedback": "Check the model conditions: These results assume constant k and h with convection at the outer surface. Critical radius is not insulation thickness."
          },
          {
            "id": "o3",
            "label": "Wire temperature always rises.",
            "feedback": "Check the model conditions: These results assume constant k and h with convection at the outer surface. Critical radius is not insulation thickness."
          }
        ],
        "hint": "These results assume constant k and h with convection at the outer surface. Critical radius is not insulation thickness.",
        "explanation": "The balance fixes q at electrical power. Changing resistance changes the required temperature difference."
      },
      {
        "id": "ht-m04-error",
        "prompt": "A classmate treats critical radius as plastic thickness and ignores the metal radius. What should we correct first?",
        "options": [
          {
            "id": "valid",
            "label": "Calculate critical thickness as $t_{cr}=k/h-r_i$ when $r_i<k/h$.",
            "feedback": "The outer radius is $r_o=r_i+t$, so thickness is a radius difference."
          },
          {
            "id": "numbers",
            "label": "Use $t_{cr}=k/h$ without the metal radius.",
            "feedback": "$k/h$ is measured from the cylinder axis; thickness starts at the metal surface."
          },
          {
            "id": "round",
            "label": "Add the metal radius: $t_{cr}=k/h+r_i$.",
            "feedback": "Adding the metal radius produces an outer radius beyond the critical value."
          }
        ],
        "explanation": "For a cylinder with constant $k$ and $h$, $r_{cr}=k/h$ is the outer radius at minimum total resistance. Thus $t_{cr}=r_{cr}-r_i$. If $r_i\\ge r_{cr}$, no positive critical thickness exists; added insulation raises resistance.",
        "hint": "Relate outer radius, metal radius, and insulation thickness."
      }
    ],
    "guidedTasks": [
      {
        "id": "ht-m04-guided",
        "title": "Check a classmate’s step",
        "prompt": "Find the first invalid decision, then explain its correction.",
        "workSample": "A classmate treats critical radius as plastic thickness and ignores the metal radius.",
        "question": {
          "prompt": "A classmate treats critical radius as plastic thickness and ignores the metal radius. What should we correct first?",
          "options": [
            {
              "id": "valid",
              "label": "Calculate critical thickness as $t_{cr}=k/h-r_i$ when $r_i<k/h$.",
              "feedback": "The outer radius is $r_o=r_i+t$, so thickness is a radius difference."
            },
            {
              "id": "numbers",
              "label": "Use $t_{cr}=k/h$ without the metal radius.",
              "feedback": "$k/h$ is measured from the cylinder axis; thickness starts at the metal surface."
            },
            {
              "id": "round",
              "label": "Add the metal radius: $t_{cr}=k/h+r_i$.",
              "feedback": "Adding the metal radius produces an outer radius beyond the critical value."
            }
          ],
          "explanation": "For a cylinder with constant $k$ and $h$, $r_{cr}=k/h$ is the outer radius at minimum total resistance. Thus $t_{cr}=r_{cr}-r_i$. If $r_i\\ge r_{cr}$, no positive critical thickness exists; added insulation raises resistance.",
          "hint": "Relate outer radius, metal radius, and insulation thickness."
        }
      }
    ],
    "essayTasks": [
      {
        "id": "ht-m04-essay",
        "title": "Explain the approach without recalculating",
        "prompt": "Why can adding plastic lower the temperature of a constant-power wire? Organize your response as KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, and ANALYSIS. Draw a labeled schematic and explain the most error-prone decision.",
        "sections": [
          "KNOWN",
          "FIND",
          "SCHEMATIC",
          "GIVEN DATA",
          "ENGINEERING MODELS",
          "ANALYSIS"
        ],
        "hints": [
          "Start with the known and requested quantities.",
          "These results assume constant k and h with convection at the outer surface. Critical radius is not insulation thickness.",
          "Write the balance, choose the constitutive relation or correlation, then check the result."
        ],
        "rubric": [
          {
            "id": "model",
            "label": "Model and boundaries",
            "fullCredit": "These results assume constant k and h with convection at the outer surface. Critical radius is not insulation thickness."
          },
          {
            "id": "reasoning",
            "label": "Reasoning",
            "fullCredit": "A fin receives heat at its base and loses heat along its surface. For a constant section, $m=\\sqrt{hP/(kA_c)}$. An insulated tip gives $q_f=\\sqrt{hPkA_c}\\,(T_b-T_\\infty)\\tanh(mL)$. Efficiency compares actual heat transfer with the value if the whole fin stayed at base temperature."
          },
          {
            "id": "check",
            "label": "Result check",
            "fullCredit": "I distinguish fixed temperature, fixed power, radius, and thickness."
          }
        ],
        "verifiedOutline": "**KNOWN.** Why can adding plastic lower the temperature of a constant-power wire?\n\n**FIND.** I distinguish fixed temperature, fixed power, radius, and thickness.\n\n**SCHEMATIC.** Use the lesson’s concept schematic, then label boundaries and transfer directions.\n\n**GIVEN DATA.** Use only the case data. Identify any additional data still needed.\n\n**ENGINEERING MODELS.** These results assume constant k and h with convection at the outer surface. Critical radius is not insulation thickness.\n\n**ANALYSIS.** A fin receives heat at its base and loses heat along its surface. For a constant section, $m=\\sqrt{hP/(kA_c)}$. An insulated tip gives $q_f=\\sqrt{hPkA_c}\\,(T_b-T_\\infty)\\tanh(mL)$. Efficiency compares actual heat transfer with the value if the whole fin stayed at base temperature.\n\nWith $k=0.15\\,\\mathrm{W/(mK)}$ and $h=24\\,\\mathrm{W/(m^2K)}$, $r_{cr}=6.25\\,\\mathrm{mm}$. A wire of radius 1 mm reaches that radius with 5.25 mm insulation. We subtract the initial radius rather than treating 6.25 mm as thickness.\n\n[MS3103_PindahPanasMassa-04-2024.pdf](https://drive.google.com/file/d/16d3073PhC1jmYB1yg-hmPnDdY7aWtiyP/view)"
      }
    ]
  },
  "ht-m05-material": {
    "title": "Two-dimensional conduction",
    "tags": [
      "m05"
    ],
    "examHook": {
      "prompt": "A round pipe sits in a square casing. Why is plane-wall resistance insufficient?",
      "targetOutcome": "Choose a model, explain its conditions, and check its result."
    },
    "body": "Heat can spread in more than one direction, so path length and area no longer stay fixed. A **shape factor** S captures geometry between two isothermal surfaces. Choose a factor matching the geometric limits. If geometry or boundary conditions differ, we can apply balances at grid nodes.",
    "keyFormula": {
      "label": "Main relation",
      "note": "S has units of metres in q=kSΔT. Shape-factor tables impose geometric ratios and surface conditions."
    },
    "microUnits": [
      {
        "id": "ht-m05-model",
        "title": "Choose the model from the conditions",
        "intuition": "Heat can spread in more than one direction, so path length and area no longer stay fixed. A **shape factor** S captures geometry between two isothermal surfaces. Choose a factor matching the geometric limits. If geometry or boundary conditions differ, we can apply balances at grid nodes.",
        "formal": "$$\nq=kS(T_1-T_2),\\qquad R=\\frac{1}{kS}\n$$",
        "validityBounds": "S has units of metres in q=kSΔT. Shape-factor tables impose geometric ratios and surface conditions.",
        "decisionCheck": {
          "prompt": "In steady 2D conduction with constant k and a uniform square grid, the four neighbors of an interior node are at 100, 80, 60, and 40°C. With no generation, what is the node temperature?",
          "options": [
            {
              "id": "o1",
              "label": "Use the 70°C average if the grid is uniform and generation is absent.",
              "feedback": "Four equal conductances make node temperature equal the neighbor average. Boundary conditions can change the weights."
            },
            {
              "id": "o2",
              "label": "Choose the highest temperature to secure the balance.",
              "feedback": "Check the model conditions: S has units of metres in q=kSΔT. Shape-factor tables impose geometric ratios and surface conditions."
            },
            {
              "id": "o3",
              "label": "Use this average for every boundary node too.",
              "feedback": "Check the model conditions: S has units of metres in q=kSΔT. Shape-factor tables impose geometric ratios and surface conditions."
            }
          ],
          "hint": "S has units of metres in q=kSΔT. Shape-factor tables impose geometric ratios and surface conditions.",
          "explanation": "Four equal conductances make node temperature equal the neighbor average. Boundary conditions can change the weights."
        }
      },
      {
        "id": "ht-m05-limits",
        "title": "Write a balance at a grid node",
        "intuition": "For a square grid, constant k, no generation, and steady conditions, $T_P=(T_E+T_W+T_N+T_S)/4$. This equation applies to an interior node. A convecting boundary node needs the correct h term and area. Also check heat entering and leaving the full body.",
        "formal": "For $S=2\\,\\mathrm m$, $k=1.5\\,\\mathrm{W/(mK)}$, and $T_1-T_2=40\\,\\mathrm K$, $q=120\\,\\mathrm W$. Resistance is $1/(1.5\\times2)=0.333\\,\\mathrm{K/W}$. This example applies only after the geometry meets the S-table conditions.",
        "validityBounds": "S has units of metres in q=kSΔT. Shape-factor tables impose geometric ratios and surface conditions."
      }
    ],
    "derivations": [
      {
        "id": "ht-m05-flow",
        "title": "Working sequence and checks",
        "content": "1. Identify the system and target quantities.\n2. List data, units, and sources.\n3. Choose a model and test its conditions.\n4. Write the symbolic relation before substitution.\n5. Check dimensions, direction, and limiting behavior.\n\nEquations and model conditions follow [MS3103_PindahPanasMassa-05-2024.pdf](https://drive.google.com/file/d/1PrWuTVlgRhEeH-7ZWymMKLNeOxDTcmkM/view)."
      }
    ],
    "checkpoints": [
      "I check geometry and boundary conditions before selecting a shape factor.",
      "I can explain the model choice before entering numbers."
    ],
    "simulation": {
      "title": "Concept schematic",
      "caption": "Concept schematic, not to scale. Learning example values are not exam data.",
      "params": []
    }
  },
  "ht-m05-practice": {
    "title": "Practice model choices",
    "tags": [
      "m05"
    ],
    "intro": "Explain your reasoning before opening the solution. Equations are available; focus on model choice and its conditions.",
    "questions": [
      {
        "id": "ht-m05-decision",
        "prompt": "In steady 2D conduction with constant k and a uniform square grid, the four neighbors of an interior node are at 100, 80, 60, and 40°C. With no generation, what is the node temperature?",
        "options": [
          {
            "id": "o1",
            "label": "Use the 70°C average if the grid is uniform and generation is absent.",
            "feedback": "Four equal conductances make node temperature equal the neighbor average. Boundary conditions can change the weights."
          },
          {
            "id": "o2",
            "label": "Choose the highest temperature to secure the balance.",
            "feedback": "Check the model conditions: S has units of metres in q=kSΔT. Shape-factor tables impose geometric ratios and surface conditions."
          },
          {
            "id": "o3",
            "label": "Use this average for every boundary node too.",
            "feedback": "Check the model conditions: S has units of metres in q=kSΔT. Shape-factor tables impose geometric ratios and surface conditions."
          }
        ],
        "hint": "S has units of metres in q=kSΔT. Shape-factor tables impose geometric ratios and surface conditions.",
        "explanation": "Four equal conductances make node temperature equal the neighbor average. Boundary conditions can change the weights."
      },
      {
        "id": "ht-m05-error",
        "prompt": "A classmate uses a buried-pipe shape factor for a pipe in a square casing. What should we correct first?",
        "options": [
          {
            "id": "numbers",
            "label": "Keep the buried-pipe factor because the pipe cross-section is still circular.",
            "feedback": "A large ground boundary differs from the four faces of a square casing."
          },
          {
            "id": "round",
            "label": "Replace the shape factor with the outer square surface area.",
            "feedback": "$S$ in $q=kS\\Delta T$ has units of length, not area."
          },
          {
            "id": "valid",
            "label": "Select the cylinder-in-square shape factor and check its size ratios and boundary temperatures.",
            "feedback": "The shape factor depends on both boundaries, not only the pipe shape."
          }
        ],
        "explanation": "A pipe in a square and a buried pipe have different conduction paths. Use the matching table entry and its dimension limits. If the outer faces exchange heat by convection, state the uniform outer-temperature approximation before combining $1/(kS)$ with a convection resistance.",
        "hint": "Match both surface shapes and boundary conditions to the table."
      }
    ],
    "guidedTasks": [
      {
        "id": "ht-m05-guided",
        "title": "Check a classmate’s step",
        "prompt": "Find the first invalid decision, then explain its correction.",
        "workSample": "A classmate uses a buried-pipe shape factor for a pipe in a square casing.",
        "question": {
          "prompt": "A classmate uses a buried-pipe shape factor for a pipe in a square casing. What should we correct first?",
          "options": [
            {
              "id": "numbers",
              "label": "Keep the buried-pipe factor because the pipe cross-section is still circular.",
              "feedback": "A large ground boundary differs from the four faces of a square casing."
            },
            {
              "id": "round",
              "label": "Replace the shape factor with the outer square surface area.",
              "feedback": "$S$ in $q=kS\\Delta T$ has units of length, not area."
            },
            {
              "id": "valid",
              "label": "Select the cylinder-in-square shape factor and check its size ratios and boundary temperatures.",
              "feedback": "The shape factor depends on both boundaries, not only the pipe shape."
            }
          ],
          "explanation": "A pipe in a square and a buried pipe have different conduction paths. Use the matching table entry and its dimension limits. If the outer faces exchange heat by convection, state the uniform outer-temperature approximation before combining $1/(kS)$ with a convection resistance.",
          "hint": "Match both surface shapes and boundary conditions to the table."
        }
      }
    ],
    "essayTasks": [
      {
        "id": "ht-m05-essay",
        "title": "Explain the approach without recalculating",
        "prompt": "A round pipe sits in a square casing. Why is plane-wall resistance insufficient? Organize your response as KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, and ANALYSIS. Draw a labeled schematic and explain the most error-prone decision.",
        "sections": [
          "KNOWN",
          "FIND",
          "SCHEMATIC",
          "GIVEN DATA",
          "ENGINEERING MODELS",
          "ANALYSIS"
        ],
        "hints": [
          "Start with the known and requested quantities.",
          "S has units of metres in q=kSΔT. Shape-factor tables impose geometric ratios and surface conditions.",
          "Write the balance, choose the constitutive relation or correlation, then check the result."
        ],
        "rubric": [
          {
            "id": "model",
            "label": "Model and boundaries",
            "fullCredit": "S has units of metres in q=kSΔT. Shape-factor tables impose geometric ratios and surface conditions."
          },
          {
            "id": "reasoning",
            "label": "Reasoning",
            "fullCredit": "For a square grid, constant k, no generation, and steady conditions, $T_P=(T_E+T_W+T_N+T_S)/4$. This equation applies to an interior node. A convecting boundary node needs the correct h term and area. Also check heat entering and leaving the full body."
          },
          {
            "id": "check",
            "label": "Result check",
            "fullCredit": "I check geometry and boundary conditions before selecting a shape factor."
          }
        ],
        "verifiedOutline": "**KNOWN.** A round pipe sits in a square casing. Why is plane-wall resistance insufficient?\n\n**FIND.** I check geometry and boundary conditions before selecting a shape factor.\n\n**SCHEMATIC.** Use the lesson’s concept schematic, then label boundaries and transfer directions.\n\n**GIVEN DATA.** Use only the case data. Identify any additional data still needed.\n\n**ENGINEERING MODELS.** S has units of metres in q=kSΔT. Shape-factor tables impose geometric ratios and surface conditions.\n\n**ANALYSIS.** For a square grid, constant k, no generation, and steady conditions, $T_P=(T_E+T_W+T_N+T_S)/4$. This equation applies to an interior node. A convecting boundary node needs the correct h term and area. Also check heat entering and leaving the full body.\n\nFor $S=2\\,\\mathrm m$, $k=1.5\\,\\mathrm{W/(mK)}$, and $T_1-T_2=40\\,\\mathrm K$, $q=120\\,\\mathrm W$. Resistance is $1/(1.5\\times2)=0.333\\,\\mathrm{K/W}$. This example applies only after the geometry meets the S-table conditions.\n\n[MS3103_PindahPanasMassa-05-2024.pdf](https://drive.google.com/file/d/1PrWuTVlgRhEeH-7ZWymMKLNeOxDTcmkM/view)"
      }
    ]
  },
  "ht-m06-material": {
    "title": "Transient conduction and the Biot number",
    "tags": [
      "m06"
    ],
    "examHook": {
      "prompt": "A copper sphere enters hot air. Can one temperature represent the whole sphere?",
      "targetOutcome": "Choose a model, explain its conditions, and check its result."
    },
    "body": "A body changes temperature while incoming and outgoing heat remain unbalanced. The **lumped capacitance model** uses one temperature for the whole body. The Biot number compares internal conduction resistance with external convection resistance. Check Bi first, then calculate the temperature response.",
    "keyFormula": {
      "label": "Main relation",
      "note": "Use the lumped approximation when Bi<0.1. This exponential assumes constant properties, h, and ambient temperature, with no generation."
    },
    "microUnits": [
      {
        "id": "ht-m06-model",
        "title": "Choose the model from the conditions",
        "intuition": "A body changes temperature while incoming and outgoing heat remain unbalanced. The **lumped capacitance model** uses one temperature for the whole body. The Biot number compares internal conduction resistance with external convection resistance. Check Bi first, then calculate the temperature response.",
        "formal": "$$\nBi=\\frac{hL_c}{k},\\quad L_c=\\frac{V}{A_s},\\quad \\frac{T-T_\\infty}{T_i-T_\\infty}=e^{-t/\\tau},\\quad \\tau=\\frac{\\rho Vc_p}{hA_s}\n$$",
        "validityBounds": "Use the lumped approximation when Bi<0.1. This exponential assumes constant properties, h, and ambient temperature, with no generation.",
        "decisionCheck": {
          "prompt": "Two bodies have equal initial temperatures but Bi=0.01 and Bi=2. Which choice is appropriate?",
          "options": [
            {
              "id": "o1",
              "label": "Use lumped for Bi=0.01 and a spatial profile for Bi=2.",
              "feedback": "An initially uniform temperature does not guarantee spatial uniformity during heating."
            },
            {
              "id": "o2",
              "label": "Use lumped for both because both start uniform.",
              "feedback": "Check the model conditions: Use the lumped approximation when Bi<0.1. This exponential assumes constant properties, h, and ambient temperature, with no generation."
            },
            {
              "id": "o3",
              "label": "Use the smaller Bi as elapsed time.",
              "feedback": "Check the model conditions: Use the lumped approximation when Bi<0.1. This exponential assumes constant properties, h, and ambient temperature, with no generation."
            }
          ],
          "hint": "Use the lumped approximation when Bi<0.1. This exponential assumes constant properties, h, and ambient temperature, with no generation.",
          "explanation": "An initially uniform temperature does not guarantee spatial uniformity during heating."
        }
      },
      {
        "id": "ht-m06-limits",
        "title": "When temperature varies with position",
        "intuition": "For larger Bi, use a solution with space and time dependence. The **Fourier number** $Fo=\\alpha t/L^2$ measures time relative to diffusion. L in a wall or sphere solution need not equal $V/A_s$. For a wall, a one-term approximation is generally used after $Fo>0.2$.",
        "formal": "At $t=\\tau$, the remaining temperature difference is $e^{-1}=0.368$ of its initial value. If $T_i=20^\\circ\\mathrm C$ and $T_\\infty=100^\\circ\\mathrm C$, temperature becomes $100+(20-100)(0.368)=70.6^\\circ\\mathrm C$.",
        "validityBounds": "Use the lumped approximation when Bi<0.1. This exponential assumes constant properties, h, and ambient temperature, with no generation."
      }
    ],
    "derivations": [
      {
        "id": "ht-m06-flow",
        "title": "Working sequence and checks",
        "content": "1. Identify the system and target quantities.\n2. List data, units, and sources.\n3. Choose a model and test its conditions.\n4. Write the symbolic relation before substitution.\n5. Check dimensions, direction, and limiting behavior.\n\nEquations and model conditions follow [MS3103_PindahPanasMassa-06-2024.pdf](https://drive.google.com/file/d/1esQc3T0ogicDwGX8-Rb8GHkr-FK8QrYe/view)."
      }
    ],
    "checkpoints": [
      "I use the appropriate length in Bi and Fo.",
      "I can explain the model choice before entering numbers."
    ],
    "simulation": {
      "title": "Concept schematic",
      "caption": "Concept schematic, not to scale. Learning example values are not exam data.",
      "params": []
    }
  },
  "ht-m06-practice": {
    "title": "Practice model choices",
    "tags": [
      "m06"
    ],
    "intro": "Explain your reasoning before opening the solution. Equations are available; focus on model choice and its conditions.",
    "questions": [
      {
        "id": "ht-m06-decision",
        "prompt": "Two bodies have equal initial temperatures but Bi=0.01 and Bi=2. Which choice is appropriate?",
        "options": [
          {
            "id": "o1",
            "label": "Use lumped for Bi=0.01 and a spatial profile for Bi=2.",
            "feedback": "An initially uniform temperature does not guarantee spatial uniformity during heating."
          },
          {
            "id": "o2",
            "label": "Use lumped for both because both start uniform.",
            "feedback": "Check the model conditions: Use the lumped approximation when Bi<0.1. This exponential assumes constant properties, h, and ambient temperature, with no generation."
          },
          {
            "id": "o3",
            "label": "Use the smaller Bi as elapsed time.",
            "feedback": "Check the model conditions: Use the lumped approximation when Bi<0.1. This exponential assumes constant properties, h, and ambient temperature, with no generation."
          }
        ],
        "hint": "Use the lumped approximation when Bi<0.1. This exponential assumes constant properties, h, and ambient temperature, with no generation.",
        "explanation": "An initially uniform temperature does not guarantee spatial uniformity during heating."
      },
      {
        "id": "ht-m06-error",
        "prompt": "A classmate uses sphere radius for the lumped test, although V/As=R/3. What should we correct first?",
        "options": [
          {
            "id": "round",
            "label": "Use $Bi=3hR/k$ because sphere area matters three times as much.",
            "feedback": "The volume-to-area ratio gives $R/3$, not $3R$."
          },
          {
            "id": "valid",
            "label": "Recalculate $Bi=h(R/3)/k$ for the lumped-capacitance test.",
            "feedback": "For a sphere, $V/A_s=(4\\pi R^3/3)/(4\\pi R^2)=R/3$."
          },
          {
            "id": "numbers",
            "label": "Use $Bi=hR/k$ with the $Bi<0.1$ criterion based on $V/A_s$.",
            "feedback": "$hR/k$ is the radius-based definition in spatial solutions; it is three times the $V/A_s$ value."
          }
        ],
        "explanation": "The lumped test uses $L_c=V/A_s=R/3$, so $Bi=hR/(3k)$. Radius-based Bi remains useful in sphere solutions with spatial gradients; keep each reference length paired with its own validity criterion.",
        "hint": "Calculate $V/A_s$ before substituting a length into Bi."
      }
    ],
    "guidedTasks": [
      {
        "id": "ht-m06-guided",
        "title": "Check a classmate’s step",
        "prompt": "Find the first invalid decision, then explain its correction.",
        "workSample": "A classmate uses sphere radius for the lumped test, although V/As=R/3.",
        "question": {
          "prompt": "A classmate uses sphere radius for the lumped test, although V/As=R/3. What should we correct first?",
          "options": [
            {
              "id": "round",
              "label": "Use $Bi=3hR/k$ because sphere area matters three times as much.",
              "feedback": "The volume-to-area ratio gives $R/3$, not $3R$."
            },
            {
              "id": "valid",
              "label": "Recalculate $Bi=h(R/3)/k$ for the lumped-capacitance test.",
              "feedback": "For a sphere, $V/A_s=(4\\pi R^3/3)/(4\\pi R^2)=R/3$."
            },
            {
              "id": "numbers",
              "label": "Use $Bi=hR/k$ with the $Bi<0.1$ criterion based on $V/A_s$.",
              "feedback": "$hR/k$ is the radius-based definition in spatial solutions; it is three times the $V/A_s$ value."
            }
          ],
          "explanation": "The lumped test uses $L_c=V/A_s=R/3$, so $Bi=hR/(3k)$. Radius-based Bi remains useful in sphere solutions with spatial gradients; keep each reference length paired with its own validity criterion.",
          "hint": "Calculate $V/A_s$ before substituting a length into Bi."
        }
      }
    ],
    "essayTasks": [
      {
        "id": "ht-m06-essay",
        "title": "Explain the approach without recalculating",
        "prompt": "A copper sphere enters hot air. Can one temperature represent the whole sphere? Organize your response as KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, and ANALYSIS. Draw a labeled schematic and explain the most error-prone decision.",
        "sections": [
          "KNOWN",
          "FIND",
          "SCHEMATIC",
          "GIVEN DATA",
          "ENGINEERING MODELS",
          "ANALYSIS"
        ],
        "hints": [
          "Start with the known and requested quantities.",
          "Use the lumped approximation when Bi<0.1. This exponential assumes constant properties, h, and ambient temperature, with no generation.",
          "Write the balance, choose the constitutive relation or correlation, then check the result."
        ],
        "rubric": [
          {
            "id": "model",
            "label": "Model and boundaries",
            "fullCredit": "Use the lumped approximation when Bi<0.1. This exponential assumes constant properties, h, and ambient temperature, with no generation."
          },
          {
            "id": "reasoning",
            "label": "Reasoning",
            "fullCredit": "For larger Bi, use a solution with space and time dependence. The **Fourier number** $Fo=\\alpha t/L^2$ measures time relative to diffusion. L in a wall or sphere solution need not equal $V/A_s$. For a wall, a one-term approximation is generally used after $Fo>0.2$."
          },
          {
            "id": "check",
            "label": "Result check",
            "fullCredit": "I use the appropriate length in Bi and Fo."
          }
        ],
        "verifiedOutline": "**KNOWN.** A copper sphere enters hot air. Can one temperature represent the whole sphere?\n\n**FIND.** I use the appropriate length in Bi and Fo.\n\n**SCHEMATIC.** Use the lesson’s concept schematic, then label boundaries and transfer directions.\n\n**GIVEN DATA.** Use only the case data. Identify any additional data still needed.\n\n**ENGINEERING MODELS.** Use the lumped approximation when Bi<0.1. This exponential assumes constant properties, h, and ambient temperature, with no generation.\n\n**ANALYSIS.** For larger Bi, use a solution with space and time dependence. The **Fourier number** $Fo=\\alpha t/L^2$ measures time relative to diffusion. L in a wall or sphere solution need not equal $V/A_s$. For a wall, a one-term approximation is generally used after $Fo>0.2$.\n\nAt $t=\\tau$, the remaining temperature difference is $e^{-1}=0.368$ of its initial value. If $T_i=20^\\circ\\mathrm C$ and $T_\\infty=100^\\circ\\mathrm C$, temperature becomes $100+(20-100)(0.368)=70.6^\\circ\\mathrm C$.\n\n[MS3103_PindahPanasMassa-06-2024.pdf](https://drive.google.com/file/d/1esQc3T0ogicDwGX8-Rb8GHkr-FK8QrYe/view)"
      }
    ]
  },
  "ht-m07-material": {
    "title": "Multidimensional transients and semi-infinite solids",
    "tags": [
      "m07"
    ],
    "examHook": {
      "prompt": "A brick has three unequal dimensions. Is a one-term approximation valid in all three directions?",
      "targetOutcome": "Choose a model, explain its conditions, and check its result."
    },
    "body": "Heat enters a brick through several faces. Center temperature depends on all three directions, not only the smallest dimension. For a rectangular body with suitable conditions, we multiply three wall solutions. Check Bi and Fo in each direction. One poorly converged direction can change both center and corner results.",
    "keyFormula": {
      "label": "Main relation",
      "note": "The product requires separable geometry, initial conditions, and boundary conditions. Use half-thickness for a symmetric wall solution."
    },
    "microUnits": [
      {
        "id": "ht-m07-model",
        "title": "Choose the model from the conditions",
        "intuition": "Heat enters a brick through several faces. Center temperature depends on all three directions, not only the smallest dimension. For a rectangular body with suitable conditions, we multiply three wall solutions. Check Bi and Fo in each direction. One poorly converged direction can change both center and corner results.",
        "formal": "$$\n\\theta(x,y,z,t)=\\theta_x(x,t)\\,\\theta_y(y,t)\\,\\theta_z(z,t)\n$$",
        "validityBounds": "The product requires separable geometry, initial conditions, and boundary conditions. Use half-thickness for a symmetric wall solution.",
        "decisionCheck": {
          "prompt": "Fo values in a block are 1.4, 0.50, and 0.13. How should we choose the series?",
          "options": [
            {
              "id": "o1",
              "label": "Check more terms, especially in the Fo=0.13 direction.",
              "feedback": "The approximation criterion applies in each direction. Mean Fo does not test the long-axis error."
            },
            {
              "id": "o2",
              "label": "Use one term because two Fo values are large.",
              "feedback": "Check the model conditions: The product requires separable geometry, initial conditions, and boundary conditions. Use half-thickness for a symmetric wall solution."
            },
            {
              "id": "o3",
              "label": "Average all three Fo values first.",
              "feedback": "Check the model conditions: The product requires separable geometry, initial conditions, and boundary conditions. Use half-thickness for a symmetric wall solution."
            }
          ],
          "hint": "The product requires separable geometry, initial conditions, and boundary conditions. Use half-thickness for a symmetric wall solution.",
          "explanation": "The approximation criterion applies in each direction. Mean Fo does not test the long-axis error."
        }
      },
      {
        "id": "ht-m07-limits",
        "title": "When can a solid be treated as semi-infinite?",
        "intuition": "If the temperature change has not reached the far boundary, use a semi-infinite solution. For constant surface temperature, $(T-T_s)/(T_i-T_s)=\\operatorname{erf}[x/(2\\sqrt{\\alpha t})]$. The affected depth grows with $\\sqrt{\\alpha t}$. An explicit finite-difference scheme also needs a stable time step.",
        "formal": "If the three normalized center solutions are 0.8, 0.9, and 0.95, the block result is $0.8\\times0.9\\times0.95=0.684$. Use it in $T=T_\\infty+\\theta(T_i-T_\\infty)$.",
        "validityBounds": "The product requires separable geometry, initial conditions, and boundary conditions. Use half-thickness for a symmetric wall solution."
      }
    ],
    "derivations": [
      {
        "id": "ht-m07-flow",
        "title": "Working sequence and checks",
        "content": "1. Identify the system and target quantities.\n2. List data, units, and sources.\n3. Choose a model and test its conditions.\n4. Write the symbolic relation before substitution.\n5. Check dimensions, direction, and limiting behavior.\n\nEquations and model conditions follow [MS3103_PindahPanasMassa-07-2024.pdf](https://drive.google.com/file/d/16agiIpAdZsT3_bb4DBVFbcUzCi4Fc4uw/view)."
      }
    ],
    "checkpoints": [
      "I check convergence and the far boundary before using an approximation.",
      "I can explain the model choice before entering numbers."
    ],
    "simulation": {
      "title": "Concept schematic",
      "caption": "Concept schematic, not to scale. Learning example values are not exam data.",
      "params": []
    }
  },
  "ht-m07-practice": {
    "title": "Practice model choices",
    "tags": [
      "m07"
    ],
    "intro": "Explain your reasoning before opening the solution. Equations are available; focus on model choice and its conditions.",
    "questions": [
      {
        "id": "ht-m07-decision",
        "prompt": "Fo values in a block are 1.4, 0.50, and 0.13. How should we choose the series?",
        "options": [
          {
            "id": "o1",
            "label": "Check more terms, especially in the Fo=0.13 direction.",
            "feedback": "The approximation criterion applies in each direction. Mean Fo does not test the long-axis error."
          },
          {
            "id": "o2",
            "label": "Use one term because two Fo values are large.",
            "feedback": "Check the model conditions: The product requires separable geometry, initial conditions, and boundary conditions. Use half-thickness for a symmetric wall solution."
          },
          {
            "id": "o3",
            "label": "Average all three Fo values first.",
            "feedback": "Check the model conditions: The product requires separable geometry, initial conditions, and boundary conditions. Use half-thickness for a symmetric wall solution."
          }
        ],
        "hint": "The product requires separable geometry, initial conditions, and boundary conditions. Use half-thickness for a symmetric wall solution.",
        "explanation": "The approximation criterion applies in each direction. Mean Fo does not test the long-axis error."
      },
      {
        "id": "ht-m07-error",
        "prompt": "A classmate computes one-dimensional wall temperature and calls it the block center temperature. What should we correct first?",
        "options": [
          {
            "id": "valid",
            "label": "Calculate three wall solutions and multiply their normalized temperature ratios if separation applies.",
            "feedback": "For separable block conditions, $\\Theta=\\Theta_x\\Theta_y\\Theta_z$."
          },
          {
            "id": "numbers",
            "label": "Add the three center temperatures from the 1D solutions.",
            "feedback": "The product applies to temperature ratios, not a sum of absolute temperatures."
          },
          {
            "id": "round",
            "label": "Use only the shortest dimension without checking heat transfer at the other faces.",
            "feedback": "Heat enters through all six faces; neglecting two directions needs a physical reason."
          }
        ],
        "explanation": "With uniform initial temperature, constant properties, and separable convection conditions, the block solution is the product of three wall solutions. Calculate $Bi_j$ and $Fo_j$ using each half-dimension, then check how many terms each series needs.",
        "hint": "Normalize temperature using the initial and ambient temperatures."
      }
    ],
    "guidedTasks": [
      {
        "id": "ht-m07-guided",
        "title": "Check a classmate’s step",
        "prompt": "Find the first invalid decision, then explain its correction.",
        "workSample": "A classmate computes one-dimensional wall temperature and calls it the block center temperature.",
        "question": {
          "prompt": "A classmate computes one-dimensional wall temperature and calls it the block center temperature. What should we correct first?",
          "options": [
            {
              "id": "valid",
              "label": "Calculate three wall solutions and multiply their normalized temperature ratios if separation applies.",
              "feedback": "For separable block conditions, $\\Theta=\\Theta_x\\Theta_y\\Theta_z$."
            },
            {
              "id": "numbers",
              "label": "Add the three center temperatures from the 1D solutions.",
              "feedback": "The product applies to temperature ratios, not a sum of absolute temperatures."
            },
            {
              "id": "round",
              "label": "Use only the shortest dimension without checking heat transfer at the other faces.",
              "feedback": "Heat enters through all six faces; neglecting two directions needs a physical reason."
            }
          ],
          "explanation": "With uniform initial temperature, constant properties, and separable convection conditions, the block solution is the product of three wall solutions. Calculate $Bi_j$ and $Fo_j$ using each half-dimension, then check how many terms each series needs.",
          "hint": "Normalize temperature using the initial and ambient temperatures."
        }
      }
    ],
    "essayTasks": [
      {
        "id": "ht-m07-essay",
        "title": "Explain the approach without recalculating",
        "prompt": "A brick has three unequal dimensions. Is a one-term approximation valid in all three directions? Organize your response as KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, and ANALYSIS. Draw a labeled schematic and explain the most error-prone decision.",
        "sections": [
          "KNOWN",
          "FIND",
          "SCHEMATIC",
          "GIVEN DATA",
          "ENGINEERING MODELS",
          "ANALYSIS"
        ],
        "hints": [
          "Start with the known and requested quantities.",
          "The product requires separable geometry, initial conditions, and boundary conditions. Use half-thickness for a symmetric wall solution.",
          "Write the balance, choose the constitutive relation or correlation, then check the result."
        ],
        "rubric": [
          {
            "id": "model",
            "label": "Model and boundaries",
            "fullCredit": "The product requires separable geometry, initial conditions, and boundary conditions. Use half-thickness for a symmetric wall solution."
          },
          {
            "id": "reasoning",
            "label": "Reasoning",
            "fullCredit": "If the temperature change has not reached the far boundary, use a semi-infinite solution. For constant surface temperature, $(T-T_s)/(T_i-T_s)=\\operatorname{erf}[x/(2\\sqrt{\\alpha t})]$. The affected depth grows with $\\sqrt{\\alpha t}$. An explicit finite-difference scheme also needs a stable time step."
          },
          {
            "id": "check",
            "label": "Result check",
            "fullCredit": "I check convergence and the far boundary before using an approximation."
          }
        ],
        "verifiedOutline": "**KNOWN.** A brick has three unequal dimensions. Is a one-term approximation valid in all three directions?\n\n**FIND.** I check convergence and the far boundary before using an approximation.\n\n**SCHEMATIC.** Use the lesson’s concept schematic, then label boundaries and transfer directions.\n\n**GIVEN DATA.** Use only the case data. Identify any additional data still needed.\n\n**ENGINEERING MODELS.** The product requires separable geometry, initial conditions, and boundary conditions. Use half-thickness for a symmetric wall solution.\n\n**ANALYSIS.** If the temperature change has not reached the far boundary, use a semi-infinite solution. For constant surface temperature, $(T-T_s)/(T_i-T_s)=\\operatorname{erf}[x/(2\\sqrt{\\alpha t})]$. The affected depth grows with $\\sqrt{\\alpha t}$. An explicit finite-difference scheme also needs a stable time step.\n\nIf the three normalized center solutions are 0.8, 0.9, and 0.95, the block result is $0.8\\times0.9\\times0.95=0.684$. Use it in $T=T_\\infty+\\theta(T_i-T_\\infty)$.\n\n[MS3103_PindahPanasMassa-07-2024.pdf](https://drive.google.com/file/d/16agiIpAdZsT3_bb4DBVFbcUzCi4Fc4uw/view)"
      }
    ]
  },
  "ht-m08-material": {
    "title": "Convection basics and boundary layers",
    "tags": [
      "m08"
    ],
    "examHook": {
      "prompt": "A plate starts heating several centimetres downstream. Does its thermal layer begin at the leading edge?",
      "targetOutcome": "Choose a model, explain its conditions, and check its result."
    },
    "body": "Fluid velocity changes near a wall because of no slip. Fluid temperature changes near the part of a surface with a temperature difference. **Velocity** and **thermal boundary layers** can begin at different locations. The coefficient h summarizes the fluid temperature gradient at the wall; it is not a material property alone.",
    "keyFormula": {
      "label": "Main relation",
      "note": "Use fluid conductivity in Nu. Reference length and property-evaluation temperature must match the correlation."
    },
    "microUnits": [
      {
        "id": "ht-m08-model",
        "title": "Choose the model from the conditions",
        "intuition": "Fluid velocity changes near a wall because of no slip. Fluid temperature changes near the part of a surface with a temperature difference. **Velocity** and **thermal boundary layers** can begin at different locations. The coefficient h summarizes the fluid temperature gradient at the wall; it is not a material property alone.",
        "formal": "$$\nNu_L=\\frac{hL}{k_f},\\qquad Re_L=\\frac{u_\\infty L}{\\nu},\\qquad Pr=\\frac{\\nu}{\\alpha}\n$$",
        "validityBounds": "Use fluid conductivity in Nu. Reference length and property-evaluation temperature must match the correlation.",
        "decisionCheck": {
          "prompt": "The front part of a plate is unheated. Where does the thermal layer begin?",
          "options": [
            {
              "id": "o1",
              "label": "Where the surface-to-fluid temperature difference begins.",
              "feedback": "A thermal layer needs a temperature difference. Wall contact alone establishes a velocity layer."
            },
            {
              "id": "o2",
              "label": "Always at the leading edge.",
              "feedback": "Check the model conditions: Use fluid conductivity in Nu. Reference length and property-evaluation temperature must match the correlation."
            },
            {
              "id": "o3",
              "label": "Only after the flow becomes turbulent.",
              "feedback": "Check the model conditions: Use fluid conductivity in Nu. Reference length and property-evaluation temperature must match the correlation."
            }
          ],
          "hint": "Use fluid conductivity in Nu. Reference length and property-evaluation temperature must match the correlation.",
          "explanation": "A thermal layer needs a temperature difference. Wall contact alone establishes a velocity layer."
        }
      },
      {
        "id": "ht-m08-limits",
        "title": "A local coefficient differs from an average",
        "intuition": "For a constant-width plate, $\\bar h_L=L^{-1}\\int_0^Lh_x\\,dx$. Do not equate the endpoint $h_L$ with $\\bar h_L$. If $h_x=Cx^{-1/2}$, integration gives $\\bar h_L=2CL^{-1/2}=2h_L$. This result follows from that correlation, not from a rule for every flow.",
        "formal": "If $h_x=10x^{-1/2}$ in SI units and $L=1\\,\\mathrm m$, then $h_L=10$ but $\\bar h_L=20\\,\\mathrm{W/(m^2K)}$. Heat from the entire plate uses the average coefficient.",
        "validityBounds": "Use fluid conductivity in Nu. Reference length and property-evaluation temperature must match the correlation."
      }
    ],
    "derivations": [
      {
        "id": "ht-m08-flow",
        "title": "Working sequence and checks",
        "content": "1. Identify the system and target quantities.\n2. List data, units, and sources.\n3. Choose a model and test its conditions.\n4. Write the symbolic relation before substitution.\n5. Check dimensions, direction, and limiting behavior.\n\nEquations and model conditions follow [MS3103_PindahPanasMassa-08-2024.pdf](https://drive.google.com/file/d/1E_Q7Q3R6SZaOmqP65UE88bUDfE1TMWS8/view)."
      }
    ],
    "checkpoints": [
      "I distinguish local values, averages, and property reference temperatures.",
      "I can explain the model choice before entering numbers."
    ],
    "simulation": {
      "title": "Concept schematic",
      "caption": "Concept schematic, not to scale. Learning example values are not exam data.",
      "params": []
    }
  },
  "ht-m08-practice": {
    "title": "Practice model choices",
    "tags": [
      "m08"
    ],
    "intro": "Explain your reasoning before opening the solution. Equations are available; focus on model choice and its conditions.",
    "questions": [
      {
        "id": "ht-m08-decision",
        "prompt": "The front part of a plate is unheated. Where does the thermal layer begin?",
        "options": [
          {
            "id": "o1",
            "label": "Where the surface-to-fluid temperature difference begins.",
            "feedback": "A thermal layer needs a temperature difference. Wall contact alone establishes a velocity layer."
          },
          {
            "id": "o2",
            "label": "Always at the leading edge.",
            "feedback": "Check the model conditions: Use fluid conductivity in Nu. Reference length and property-evaluation temperature must match the correlation."
          },
          {
            "id": "o3",
            "label": "Only after the flow becomes turbulent.",
            "feedback": "Check the model conditions: Use fluid conductivity in Nu. Reference length and property-evaluation temperature must match the correlation."
          }
        ],
        "hint": "Use fluid conductivity in Nu. Reference length and property-evaluation temperature must match the correlation.",
        "explanation": "A thermal layer needs a temperature difference. Wall contact alone establishes a velocity layer."
      },
      {
        "id": "ht-m08-error",
        "prompt": "A classmate uses the endpoint local coefficient to calculate heat from the entire plate. What should we correct first?",
        "options": [
          {
            "id": "numbers",
            "label": "Use the endpoint $h_L$ for the entire plate.",
            "feedback": "The local endpoint value does not represent the full developing boundary layer."
          },
          {
            "id": "round",
            "label": "Use leading-edge $h_x$ over the whole area because it is largest.",
            "feedback": "The leading-edge value does not apply downstream and can be singular in an ideal model."
          },
          {
            "id": "valid",
            "label": "Use $\\bar h_L=L^{-1}\\int_0^Lh_x\\,dx$ for an isothermal plate of constant width.",
            "feedback": "Integration sums each surface segment’s contribution to total heat transfer."
          }
        ],
        "explanation": "For constant $T_s$ and width $W$, $q=W(T_s-T_\\infty)\\int_0^Lh_x\\,dx=\\bar h_LWL(T_s-T_\\infty)$. If $h_x=Cx^{-1/2}$, then $\\bar h_L=2h_L$; the factor two follows from this particular form.",
        "hint": "Write $dq=h_x(T_s-T_\\infty)W\\,dx$, then integrate."
      }
    ],
    "guidedTasks": [
      {
        "id": "ht-m08-guided",
        "title": "Check a classmate’s step",
        "prompt": "Find the first invalid decision, then explain its correction.",
        "workSample": "A classmate uses the endpoint local coefficient to calculate heat from the entire plate.",
        "question": {
          "prompt": "A classmate uses the endpoint local coefficient to calculate heat from the entire plate. What should we correct first?",
          "options": [
            {
              "id": "numbers",
              "label": "Use the endpoint $h_L$ for the entire plate.",
              "feedback": "The local endpoint value does not represent the full developing boundary layer."
            },
            {
              "id": "round",
              "label": "Use leading-edge $h_x$ over the whole area because it is largest.",
              "feedback": "The leading-edge value does not apply downstream and can be singular in an ideal model."
            },
            {
              "id": "valid",
              "label": "Use $\\bar h_L=L^{-1}\\int_0^Lh_x\\,dx$ for an isothermal plate of constant width.",
              "feedback": "Integration sums each surface segment’s contribution to total heat transfer."
            }
          ],
          "explanation": "For constant $T_s$ and width $W$, $q=W(T_s-T_\\infty)\\int_0^Lh_x\\,dx=\\bar h_LWL(T_s-T_\\infty)$. If $h_x=Cx^{-1/2}$, then $\\bar h_L=2h_L$; the factor two follows from this particular form.",
          "hint": "Write $dq=h_x(T_s-T_\\infty)W\\,dx$, then integrate."
        }
      }
    ],
    "essayTasks": [
      {
        "id": "ht-m08-essay",
        "title": "Explain the approach without recalculating",
        "prompt": "A plate starts heating several centimetres downstream. Does its thermal layer begin at the leading edge? Organize your response as KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, and ANALYSIS. Draw a labeled schematic and explain the most error-prone decision.",
        "sections": [
          "KNOWN",
          "FIND",
          "SCHEMATIC",
          "GIVEN DATA",
          "ENGINEERING MODELS",
          "ANALYSIS"
        ],
        "hints": [
          "Start with the known and requested quantities.",
          "Use fluid conductivity in Nu. Reference length and property-evaluation temperature must match the correlation.",
          "Write the balance, choose the constitutive relation or correlation, then check the result."
        ],
        "rubric": [
          {
            "id": "model",
            "label": "Model and boundaries",
            "fullCredit": "Use fluid conductivity in Nu. Reference length and property-evaluation temperature must match the correlation."
          },
          {
            "id": "reasoning",
            "label": "Reasoning",
            "fullCredit": "For a constant-width plate, $\\bar h_L=L^{-1}\\int_0^Lh_x\\,dx$. Do not equate the endpoint $h_L$ with $\\bar h_L$. If $h_x=Cx^{-1/2}$, integration gives $\\bar h_L=2CL^{-1/2}=2h_L$. This result follows from that correlation, not from a rule for every flow."
          },
          {
            "id": "check",
            "label": "Result check",
            "fullCredit": "I distinguish local values, averages, and property reference temperatures."
          }
        ],
        "verifiedOutline": "**KNOWN.** A plate starts heating several centimetres downstream. Does its thermal layer begin at the leading edge?\n\n**FIND.** I distinguish local values, averages, and property reference temperatures.\n\n**SCHEMATIC.** Use the lesson’s concept schematic, then label boundaries and transfer directions.\n\n**GIVEN DATA.** Use only the case data. Identify any additional data still needed.\n\n**ENGINEERING MODELS.** Use fluid conductivity in Nu. Reference length and property-evaluation temperature must match the correlation.\n\n**ANALYSIS.** For a constant-width plate, $\\bar h_L=L^{-1}\\int_0^Lh_x\\,dx$. Do not equate the endpoint $h_L$ with $\\bar h_L$. If $h_x=Cx^{-1/2}$, integration gives $\\bar h_L=2CL^{-1/2}=2h_L$. This result follows from that correlation, not from a rule for every flow.\n\nIf $h_x=10x^{-1/2}$ in SI units and $L=1\\,\\mathrm m$, then $h_L=10$ but $\\bar h_L=20\\,\\mathrm{W/(m^2K)}$. Heat from the entire plate uses the average coefficient.\n\n[MS3103_PindahPanasMassa-08-2024.pdf](https://drive.google.com/file/d/1E_Q7Q3R6SZaOmqP65UE88bUDfE1TMWS8/view)"
      }
    ]
  },
  "ht-m09-material": {
    "title": "External forced convection",
    "tags": [
      "m09"
    ],
    "examHook": {
      "prompt": "Air passes over a plate, a cylinder, and a sphere. Can we use one correlation for all three?",
      "targetOutcome": "Choose a model, explain its conditions, and check its result."
    },
    "body": "A pump or fan drives the flow. Body shape sets the boundary layer, separation, and heat-transfer area. Start with geometry and flow direction. Calculate Re, select the flow range, then find Nu. Next convert Nu to h and connect h to an energy balance.",
    "keyFormula": {
      "label": "Main relation",
      "note": "This example applies to an isothermal plate with laminar flow from the leading edge, commonly ReL<5×10⁵ and Pr≥0.6. Do not apply it to a sphere or crossflow cylinder."
    },
    "microUnits": [
      {
        "id": "ht-m09-model",
        "title": "Choose the model from the conditions",
        "intuition": "A pump or fan drives the flow. Body shape sets the boundary layer, separation, and heat-transfer area. Start with geometry and flow direction. Calculate Re, select the flow range, then find Nu. Next convert Nu to h and connect h to an energy balance.",
        "formal": "$$\n\\overline{Nu}_L=0.664Re_L^{1/2}Pr^{1/3},\\qquad \\bar h_L=\\frac{\\overline{Nu}_Lk_f}{L}\n$$",
        "validityBounds": "This example applies to an isothermal plate with laminar flow from the leading edge, commonly ReL<5×10⁵ and Pr≥0.6. Do not apply it to a sphere or crossflow cylinder.",
        "decisionCheck": {
          "prompt": "Plate Re exceeds the laminar correlation range. What should we do next?",
          "options": [
            {
              "id": "o1",
              "label": "Choose an appropriate transition or turbulent correlation.",
              "feedback": "A correlation applies only within its supported range. Substitution outside the range does not make a valid prediction."
            },
            {
              "id": "o2",
              "label": "Keep the laminar formula because it is shorter.",
              "feedback": "Check the model conditions: This example applies to an isothermal plate with laminar flow from the leading edge, commonly ReL<5×10⁵ and Pr≥0.6. Do not apply it to a sphere or crossflow cylinder."
            },
            {
              "id": "o3",
              "label": "Remove velocity dependence.",
              "feedback": "Check the model conditions: This example applies to an isothermal plate with laminar flow from the leading edge, commonly ReL<5×10⁵ and Pr≥0.6. Do not apply it to a sphere or crossflow cylinder."
            }
          ],
          "hint": "This example applies to an isothermal plate with laminar flow from the leading edge, commonly ReL<5×10⁵ and Pr≥0.6. Do not apply it to a sphere or crossflow cylinder.",
          "explanation": "A correlation applies only within its supported range. Substitution outside the range does not make a valid prediction."
        }
      },
      {
        "id": "ht-m09-limits",
        "title": "Match properties to the correlation",
        "intuition": "Many plate correlations use film temperature $(T_s+T_\\infty)/2$. Others require bulk properties plus a surface-viscosity correction. In a tube bank, maximum gap velocity can exceed approach velocity. Read the definitions before entering numbers.",
        "formal": "For an example laminar plate with $Re_L=10^4$, $Pr=1$, $k_f=0.03\\,\\mathrm{W/(mK)}$, and $L=0.2\\,\\mathrm m$, $\\bar{Nu}_L=66.4$ and $\\bar h=9.96\\,\\mathrm{W/(m^2K)}$.",
        "validityBounds": "This example applies to an isothermal plate with laminar flow from the leading edge, commonly ReL<5×10⁵ and Pr≥0.6. Do not apply it to a sphere or crossflow cylinder."
      }
    ],
    "derivations": [
      {
        "id": "ht-m09-flow",
        "title": "Working sequence and checks",
        "content": "1. Identify the system and target quantities.\n2. List data, units, and sources.\n3. Choose a model and test its conditions.\n4. Write the symbolic relation before substitution.\n5. Check dimensions, direction, and limiting behavior.\n\nEquations and model conditions follow [MS3103_PindahPanasMassa-09-2024.pdf](https://drive.google.com/file/d/1yaNiDcqYWkjAc_HaWTic0ubi3ItH0jlG/view)."
      }
    ],
    "checkpoints": [
      "I check body shape and correlation limits.",
      "I can explain the model choice before entering numbers."
    ],
    "simulation": {
      "title": "Concept schematic",
      "caption": "Concept schematic, not to scale. Learning example values are not exam data.",
      "params": []
    }
  },
  "ht-m09-practice": {
    "title": "Practice model choices",
    "tags": [
      "m09"
    ],
    "intro": "Explain your reasoning before opening the solution. Equations are available; focus on model choice and its conditions.",
    "questions": [
      {
        "id": "ht-m09-decision",
        "prompt": "Plate Re exceeds the laminar correlation range. What should we do next?",
        "options": [
          {
            "id": "o1",
            "label": "Choose an appropriate transition or turbulent correlation.",
            "feedback": "A correlation applies only within its supported range. Substitution outside the range does not make a valid prediction."
          },
          {
            "id": "o2",
            "label": "Keep the laminar formula because it is shorter.",
            "feedback": "Check the model conditions: This example applies to an isothermal plate with laminar flow from the leading edge, commonly ReL<5×10⁵ and Pr≥0.6. Do not apply it to a sphere or crossflow cylinder."
          },
          {
            "id": "o3",
            "label": "Remove velocity dependence.",
            "feedback": "Check the model conditions: This example applies to an isothermal plate with laminar flow from the leading edge, commonly ReL<5×10⁵ and Pr≥0.6. Do not apply it to a sphere or crossflow cylinder."
          }
        ],
        "hint": "This example applies to an isothermal plate with laminar flow from the leading edge, commonly ReL<5×10⁵ and Pr≥0.6. Do not apply it to a sphere or crossflow cylinder.",
        "explanation": "A correlation applies only within its supported range. Substitution outside the range does not make a valid prediction."
      },
      {
        "id": "ht-m09-error",
        "prompt": "A classmate inserts a sphere diameter into a flat-plate correlation without checking geometry. What should we correct first?",
        "options": [
          {
            "id": "round",
            "label": "Use the plate correlation and multiply by sphere area.",
            "feedback": "Area affects $q=hA\\Delta T$ but cannot correct $h$ from an unsuitable correlation."
          },
          {
            "id": "valid",
            "label": "Select a sphere correlation based on diameter, then check its $Re$ and $Pr$ ranges.",
            "feedback": "Curvature and flow separation around a sphere require a matching correlation."
          },
          {
            "id": "numbers",
            "label": "Keep the plate correlation but substitute the sphere radius.",
            "feedback": "Changing the reference length alone does not turn a plate model into a sphere model."
          }
        ],
        "explanation": "A correlation specifies geometry, reference length, flow regime, and property temperature. For a sphere, calculate $Re_D$ and choose a sphere correlation within its range. Then use $h=Nu_Dk_f/D$.",
        "hint": "Identify the body shape before selecting a Nusselt correlation."
      }
    ],
    "guidedTasks": [
      {
        "id": "ht-m09-guided",
        "title": "Check a classmate’s step",
        "prompt": "Find the first invalid decision, then explain its correction.",
        "workSample": "A classmate inserts a sphere diameter into a flat-plate correlation without checking geometry.",
        "question": {
          "prompt": "A classmate inserts a sphere diameter into a flat-plate correlation without checking geometry. What should we correct first?",
          "options": [
            {
              "id": "round",
              "label": "Use the plate correlation and multiply by sphere area.",
              "feedback": "Area affects $q=hA\\Delta T$ but cannot correct $h$ from an unsuitable correlation."
            },
            {
              "id": "valid",
              "label": "Select a sphere correlation based on diameter, then check its $Re$ and $Pr$ ranges.",
              "feedback": "Curvature and flow separation around a sphere require a matching correlation."
            },
            {
              "id": "numbers",
              "label": "Keep the plate correlation but substitute the sphere radius.",
              "feedback": "Changing the reference length alone does not turn a plate model into a sphere model."
            }
          ],
          "explanation": "A correlation specifies geometry, reference length, flow regime, and property temperature. For a sphere, calculate $Re_D$ and choose a sphere correlation within its range. Then use $h=Nu_Dk_f/D$.",
          "hint": "Identify the body shape before selecting a Nusselt correlation."
        }
      }
    ],
    "essayTasks": [
      {
        "id": "ht-m09-essay",
        "title": "Explain the approach without recalculating",
        "prompt": "Air passes over a plate, a cylinder, and a sphere. Can we use one correlation for all three? Organize your response as KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, and ANALYSIS. Draw a labeled schematic and explain the most error-prone decision.",
        "sections": [
          "KNOWN",
          "FIND",
          "SCHEMATIC",
          "GIVEN DATA",
          "ENGINEERING MODELS",
          "ANALYSIS"
        ],
        "hints": [
          "Start with the known and requested quantities.",
          "This example applies to an isothermal plate with laminar flow from the leading edge, commonly ReL<5×10⁵ and Pr≥0.6. Do not apply it to a sphere or crossflow cylinder.",
          "Write the balance, choose the constitutive relation or correlation, then check the result."
        ],
        "rubric": [
          {
            "id": "model",
            "label": "Model and boundaries",
            "fullCredit": "This example applies to an isothermal plate with laminar flow from the leading edge, commonly ReL<5×10⁵ and Pr≥0.6. Do not apply it to a sphere or crossflow cylinder."
          },
          {
            "id": "reasoning",
            "label": "Reasoning",
            "fullCredit": "Many plate correlations use film temperature $(T_s+T_\\infty)/2$. Others require bulk properties plus a surface-viscosity correction. In a tube bank, maximum gap velocity can exceed approach velocity. Read the definitions before entering numbers."
          },
          {
            "id": "check",
            "label": "Result check",
            "fullCredit": "I check body shape and correlation limits."
          }
        ],
        "verifiedOutline": "**KNOWN.** Air passes over a plate, a cylinder, and a sphere. Can we use one correlation for all three?\n\n**FIND.** I check body shape and correlation limits.\n\n**SCHEMATIC.** Use the lesson’s concept schematic, then label boundaries and transfer directions.\n\n**GIVEN DATA.** Use only the case data. Identify any additional data still needed.\n\n**ENGINEERING MODELS.** This example applies to an isothermal plate with laminar flow from the leading edge, commonly ReL<5×10⁵ and Pr≥0.6. Do not apply it to a sphere or crossflow cylinder.\n\n**ANALYSIS.** Many plate correlations use film temperature $(T_s+T_\\infty)/2$. Others require bulk properties plus a surface-viscosity correction. In a tube bank, maximum gap velocity can exceed approach velocity. Read the definitions before entering numbers.\n\nFor an example laminar plate with $Re_L=10^4$, $Pr=1$, $k_f=0.03\\,\\mathrm{W/(mK)}$, and $L=0.2\\,\\mathrm m$, $\\bar{Nu}_L=66.4$ and $\\bar h=9.96\\,\\mathrm{W/(m^2K)}$.\n\n[MS3103_PindahPanasMassa-09-2024.pdf](https://drive.google.com/file/d/1yaNiDcqYWkjAc_HaWTic0ubi3ItH0jlG/view)"
      }
    ]
  },
  "ht-m10-material": {
    "title": "Convection in pipes and annuli",
    "tags": [
      "m10"
    ],
    "examHook": {
      "prompt": "Fluid enters a pipe with constant wall temperature. Why does the temperature difference decrease downstream?",
      "targetOutcome": "Choose a model, explain its conditions, and check its result."
    },
    "body": "Fluid gains heat as it moves, so its bulk temperature changes. We need two checks: whether the velocity profile is developed and whether the thermal profile is developed. For high-Pr fluids, the thermal entry region can be much longer. Constant wall temperature also differs from constant wall heat flux.",
    "keyFormula": {
      "label": "Main relation",
      "note": "The exponential uses constant Ts, average h, constant properties, and negligible axial conduction. Pw is the wetted perimeter; heated perimeter P may differ."
    },
    "microUnits": [
      {
        "id": "ht-m10-model",
        "title": "Choose the model from the conditions",
        "intuition": "Fluid gains heat as it moves, so its bulk temperature changes. We need two checks: whether the velocity profile is developed and whether the thermal profile is developed. For high-Pr fluids, the thermal entry region can be much longer. Constant wall temperature also differs from constant wall heat flux.",
        "formal": "$$\n\\frac{T_s-T_{m,o}}{T_s-T_{m,i}}=\\exp\\!\\left(-\\frac{\\bar hPL}{\\dot m c_p}\\right),\\qquad D_h=\\frac{4A_c}{P_w}\n$$",
        "validityBounds": "The exponential uses constant Ts, average h, constant properties, and negligible axial conduction. Pw is the wetted perimeter; heated perimeter P may differ.",
        "decisionCheck": {
          "prompt": "Re is small, but thermal entry length exceeds pipe length. Is Nu=3.66 immediately valid?",
          "options": [
            {
              "id": "o1",
              "label": "No; use a thermal-entry correlation.",
              "feedback": "Laminar flow and fully developed flow are separate conditions."
            },
            {
              "id": "o2",
              "label": "Yes; small Re is sufficient.",
              "feedback": "Check the model conditions: The exponential uses constant Ts, average h, constant properties, and negligible axial conduction. Pw is the wetted perimeter; heated perimeter P may differ."
            },
            {
              "id": "o3",
              "label": "Yes; every pipe flow has constant Nu.",
              "feedback": "Check the model conditions: The exponential uses constant Ts, average h, constant properties, and negligible axial conduction. Pw is the wetted perimeter; heated perimeter P may differ."
            }
          ],
          "hint": "The exponential uses constant Ts, average h, constant properties, and negligible axial conduction. Pw is the wetted perimeter; heated perimeter P may differ.",
          "explanation": "Laminar flow and fully developed flow are separate conditions."
        }
      },
      {
        "id": "ht-m10-limits",
        "title": "Nu depends on the wall condition",
        "intuition": "A fully developed laminar circular tube gives $Nu=3.66$ for fixed wall temperature and $Nu=4.36$ for fixed flux. These values do not generally apply to entry regions or annuli. For an annulus, define $D_i$ as the inner tube’s outside diameter and $D_o$ as the shell’s inside diameter. Use $D_i/D_o$ and the heated boundary. Both walls give $D_h=D_o-D_i$; if only the inner tube is hot, its heated area is $\\pi D_iL$.",
        "formal": "If $\\bar hPL/(\\dot mc_p)=1$, $T_s=100^\\circ\\mathrm C$, and $T_{m,i}=20^\\circ\\mathrm C$, then $T_{m,o}=100-80e^{-1}=70.6^\\circ\\mathrm C$. Outlet temperature remains below wall temperature.",
        "validityBounds": "The exponential uses constant Ts, average h, constant properties, and negligible axial conduction. Pw is the wetted perimeter; heated perimeter P may differ."
      }
    ],
    "derivations": [
      {
        "id": "ht-m10-flow",
        "title": "Working sequence and checks",
        "content": "1. Identify the system and target quantities.\n2. List data, units, and sources.\n3. Choose a model and test its conditions.\n4. Write the symbolic relation before substitution.\n5. Check dimensions, direction, and limiting behavior.\n\nEquations and model conditions follow [MS3103_PindahPanasMassa-10-2024.pdf](https://drive.google.com/file/d/124pwJDyqZCgyfnmXNDj3RfJKiM20Bgjh/view)."
      }
    ],
    "checkpoints": [
      "I distinguish wetted perimeter, heated perimeter, and entry regions.",
      "I can explain the model choice before entering numbers."
    ],
    "simulation": {
      "title": "Concept schematic",
      "caption": "Concept schematic, not to scale. Learning example values are not exam data.",
      "params": []
    }
  },
  "ht-m10-practice": {
    "title": "Practice model choices",
    "tags": [
      "m10"
    ],
    "intro": "Explain your reasoning before opening the solution. Equations are available; focus on model choice and its conditions.",
    "questions": [
      {
        "id": "ht-m10-decision",
        "prompt": "Re is small, but thermal entry length exceeds pipe length. Is Nu=3.66 immediately valid?",
        "options": [
          {
            "id": "o1",
            "label": "No; use a thermal-entry correlation.",
            "feedback": "Laminar flow and fully developed flow are separate conditions."
          },
          {
            "id": "o2",
            "label": "Yes; small Re is sufficient.",
            "feedback": "Check the model conditions: The exponential uses constant Ts, average h, constant properties, and negligible axial conduction. Pw is the wetted perimeter; heated perimeter P may differ."
          },
          {
            "id": "o3",
            "label": "Yes; every pipe flow has constant Nu.",
            "feedback": "Check the model conditions: The exponential uses constant Ts, average h, constant properties, and negligible axial conduction. Pw is the wetted perimeter; heated perimeter P may differ."
          }
        ],
        "hint": "The exponential uses constant Ts, average h, constant properties, and negligible axial conduction. Pw is the wetted perimeter; heated perimeter P may differ.",
        "explanation": "Laminar flow and fully developed flow are separate conditions."
      },
      {
        "id": "ht-m10-error",
        "prompt": "A classmate uses the full annulus wetted perimeter for heating, although only the inner tube is heated. What should we correct first?",
        "options": [
          {
            "id": "valid",
            "label": "Use $P_h=\\pi D_i$ for heated area and $P_w=\\pi(D_i+D_o)$ for $D_h$.",
            "feedback": "Only the inner tube supplies heat, but both walls bound the flow."
          },
          {
            "id": "numbers",
            "label": "Use $P_h=P_w=\\pi(D_i+D_o)$ because water touches both walls.",
            "feedback": "An adiabatic outer wall still wets the fluid but adds no heated area."
          },
          {
            "id": "round",
            "label": "Use $P_h=\\pi(D_o-D_i)$ because the diameter difference describes the gap.",
            "feedback": "$D_o-D_i$ is the hydraulic diameter; multiplying it by $\\pi$ does not give the heated perimeter."
          }
        ],
        "explanation": "Define $D_i$ as the inner tube’s outside diameter and $D_o$ as the shell’s inside diameter. Then $A_c=\\pi(D_o^2-D_i^2)/4$ and $P_w=\\pi(D_o+D_i)$ give $D_h=D_o-D_i$. If only the inner tube is heated, $A_h=\\pi D_iL$.",
        "hint": "Separate the flow-contact boundary from the heat-supplying boundary."
      }
    ],
    "guidedTasks": [
      {
        "id": "ht-m10-guided",
        "title": "Check a classmate’s step",
        "prompt": "Find the first invalid decision, then explain its correction.",
        "workSample": "A classmate uses the full annulus wetted perimeter for heating, although only the inner tube is heated.",
        "question": {
          "prompt": "A classmate uses the full annulus wetted perimeter for heating, although only the inner tube is heated. What should we correct first?",
          "options": [
            {
              "id": "valid",
              "label": "Use $P_h=\\pi D_i$ for heated area and $P_w=\\pi(D_i+D_o)$ for $D_h$.",
              "feedback": "Only the inner tube supplies heat, but both walls bound the flow."
            },
            {
              "id": "numbers",
              "label": "Use $P_h=P_w=\\pi(D_i+D_o)$ because water touches both walls.",
              "feedback": "An adiabatic outer wall still wets the fluid but adds no heated area."
            },
            {
              "id": "round",
              "label": "Use $P_h=\\pi(D_o-D_i)$ because the diameter difference describes the gap.",
              "feedback": "$D_o-D_i$ is the hydraulic diameter; multiplying it by $\\pi$ does not give the heated perimeter."
            }
          ],
          "explanation": "Define $D_i$ as the inner tube’s outside diameter and $D_o$ as the shell’s inside diameter. Then $A_c=\\pi(D_o^2-D_i^2)/4$ and $P_w=\\pi(D_o+D_i)$ give $D_h=D_o-D_i$. If only the inner tube is heated, $A_h=\\pi D_iL$.",
          "hint": "Separate the flow-contact boundary from the heat-supplying boundary."
        }
      }
    ],
    "essayTasks": [
      {
        "id": "ht-m10-essay",
        "title": "Explain the approach without recalculating",
        "prompt": "Fluid enters a pipe with constant wall temperature. Why does the temperature difference decrease downstream? Organize your response as KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, and ANALYSIS. Draw a labeled schematic and explain the most error-prone decision.",
        "sections": [
          "KNOWN",
          "FIND",
          "SCHEMATIC",
          "GIVEN DATA",
          "ENGINEERING MODELS",
          "ANALYSIS"
        ],
        "hints": [
          "Start with the known and requested quantities.",
          "The exponential uses constant Ts, average h, constant properties, and negligible axial conduction. Pw is the wetted perimeter; heated perimeter P may differ.",
          "Write the balance, choose the constitutive relation or correlation, then check the result."
        ],
        "rubric": [
          {
            "id": "model",
            "label": "Model and boundaries",
            "fullCredit": "The exponential uses constant Ts, average h, constant properties, and negligible axial conduction. Pw is the wetted perimeter; heated perimeter P may differ."
          },
          {
            "id": "reasoning",
            "label": "Reasoning",
            "fullCredit": "A fully developed laminar circular tube gives $Nu=3.66$ for fixed wall temperature and $Nu=4.36$ for fixed flux. These values do not generally apply to entry regions or annuli. For an annulus, define $D_i$ as the inner tube’s outside diameter and $D_o$ as the shell’s inside diameter. Use $D_i/D_o$ and the heated boundary. Both walls give $D_h=D_o-D_i$; if only the inner tube is hot, its heated area is $\\pi D_iL$."
          },
          {
            "id": "check",
            "label": "Result check",
            "fullCredit": "I distinguish wetted perimeter, heated perimeter, and entry regions."
          }
        ],
        "verifiedOutline": "**KNOWN.** Fluid enters a pipe with constant wall temperature. Why does the temperature difference decrease downstream?\n\n**FIND.** I distinguish wetted perimeter, heated perimeter, and entry regions.\n\n**SCHEMATIC.** Use the lesson’s concept schematic, then label boundaries and transfer directions.\n\n**GIVEN DATA.** Use only the case data. Identify any additional data still needed.\n\n**ENGINEERING MODELS.** The exponential uses constant Ts, average h, constant properties, and negligible axial conduction. Pw is the wetted perimeter; heated perimeter P may differ.\n\n**ANALYSIS.** A fully developed laminar circular tube gives $Nu=3.66$ for fixed wall temperature and $Nu=4.36$ for fixed flux. These values do not generally apply to entry regions or annuli. For an annulus, define $D_i$ as the inner tube’s outside diameter and $D_o$ as the shell’s inside diameter. Use $D_i/D_o$ and the heated boundary. Both walls give $D_h=D_o-D_i$; if only the inner tube is hot, its heated area is $\\pi D_iL$.\n\nIf $\\bar hPL/(\\dot mc_p)=1$, $T_s=100^\\circ\\mathrm C$, and $T_{m,i}=20^\\circ\\mathrm C$, then $T_{m,o}=100-80e^{-1}=70.6^\\circ\\mathrm C$. Outlet temperature remains below wall temperature.\n\n[MS3103_PindahPanasMassa-10-2024.pdf](https://drive.google.com/file/d/124pwJDyqZCgyfnmXNDj3RfJKiM20Bgjh/view)"
      }
    ]
  },
  "ht-m11-material": {
    "title": "Natural convection and correlation choice",
    "tags": [
      "m11"
    ],
    "examHook": {
      "prompt": "A hot plate sits in still fluid. What drives flow without a pump?",
      "targetOutcome": "Choose a model, explain its conditions, and check its result."
    },
    "body": "Heating changes fluid density. In gravity, density differences create buoyancy. **Natural convection** combines buoyancy, viscosity, and thermal diffusion. Surface shape and orientation determine whether warmer fluid can rise freely. We calculate Ra before choosing a correlation.",
    "keyFormula": {
      "label": "Main relation",
      "note": "Vertical-plate reference length is height. Many horizontal-plate correlations use A/P. Properties usually follow film temperature."
    },
    "microUnits": [
      {
        "id": "ht-m11-model",
        "title": "Choose the model from the conditions",
        "intuition": "Heating changes fluid density. In gravity, density differences create buoyancy. **Natural convection** combines buoyancy, viscosity, and thermal diffusion. Surface shape and orientation determine whether warmer fluid can rise freely. We calculate Ra before choosing a correlation.",
        "formal": "$$\nRa_L=Gr_LPr=\\frac{g\\beta|T_s-T_\\infty|L^3}{\\nu\\alpha}\n$$",
        "validityBounds": "Vertical-plate reference length is height. Many horizontal-plate correlations use A/P. Properties usually follow film temperature.",
        "decisionCheck": {
          "prompt": "Data give Ra near 10¹², but the supplied equation is limited to laminar flow. What should we do?",
          "options": [
            {
              "id": "o1",
              "label": "Explain the range mismatch before interpreting the result.",
              "feedback": "The data must meet the correlation conditions. A stated assumption may still need testing."
            },
            {
              "id": "o2",
              "label": "Change Ra to match the equation.",
              "feedback": "Check the model conditions: Vertical-plate reference length is height. Many horizontal-plate correlations use A/P. Properties usually follow film temperature."
            },
            {
              "id": "o3",
              "label": "Assume the word laminar proves the model.",
              "feedback": "Check the model conditions: Vertical-plate reference length is height. Many horizontal-plate correlations use A/P. Properties usually follow film temperature."
            }
          ],
          "hint": "Vertical-plate reference length is height. Many horizontal-plate correlations use A/P. Properties usually follow film temperature.",
          "explanation": "The data must meet the correlation conditions. A stated assumption may still need testing."
        }
      },
      {
        "id": "ht-m11-limits",
        "title": "Do not skip orientation or range checks",
        "intuition": "A hot plate facing upward and one facing downward do not use the same correlation. A large Ra can also invalidate a laminar assumption. If an exam equation conflicts with the calculated Ra, show the formal result and state its limit. For mixed convection, $Gr/Re^2$ helps assess buoyancy.",
        "formal": "A square plate of side 0.4 m has $A/P=0.16/1.6=0.1\\,\\mathrm m$. Using 0.4 m increases Ra by $(0.4/0.1)^3=64$. Reference length can change the model decision.",
        "validityBounds": "Vertical-plate reference length is height. Many horizontal-plate correlations use A/P. Properties usually follow film temperature."
      }
    ],
    "derivations": [
      {
        "id": "ht-m11-flow",
        "title": "Working sequence and checks",
        "content": "1. Identify the system and target quantities.\n2. List data, units, and sources.\n3. Choose a model and test its conditions.\n4. Write the symbolic relation before substitution.\n5. Check dimensions, direction, and limiting behavior.\n\nEquations and model conditions follow [MS3103_PindahPanasMassa-11-2024.pdf](https://drive.google.com/file/d/1olssQ78xc202U3buu-_sGNdaLGzKYMwJ/view)."
      }
    ],
    "checkpoints": [
      "I check surface orientation, reference length, and Ra.",
      "I can explain the model choice before entering numbers."
    ],
    "simulation": {
      "title": "Concept schematic",
      "caption": "Concept schematic, not to scale. Learning example values are not exam data.",
      "params": []
    }
  },
  "ht-m11-practice": {
    "title": "Practice model choices",
    "tags": [
      "m11"
    ],
    "intro": "Explain your reasoning before opening the solution. Equations are available; focus on model choice and its conditions.",
    "questions": [
      {
        "id": "ht-m11-decision",
        "prompt": "Data give Ra near 10¹², but the supplied equation is limited to laminar flow. What should we do?",
        "options": [
          {
            "id": "o1",
            "label": "Explain the range mismatch before interpreting the result.",
            "feedback": "The data must meet the correlation conditions. A stated assumption may still need testing."
          },
          {
            "id": "o2",
            "label": "Change Ra to match the equation.",
            "feedback": "Check the model conditions: Vertical-plate reference length is height. Many horizontal-plate correlations use A/P. Properties usually follow film temperature."
          },
          {
            "id": "o3",
            "label": "Assume the word laminar proves the model.",
            "feedback": "Check the model conditions: Vertical-plate reference length is height. Many horizontal-plate correlations use A/P. Properties usually follow film temperature."
          }
        ],
        "hint": "Vertical-plate reference length is height. Many horizontal-plate correlations use A/P. Properties usually follow film temperature.",
        "explanation": "The data must meet the correlation conditions. A stated assumption may still need testing."
      },
      {
        "id": "ht-m11-error",
        "prompt": "A classmate treats plate height as A/P for a horizontal plate without computing perimeter. What should we correct first?",
        "options": [
          {
            "id": "numbers",
            "label": "Use the longest side in every horizontal-plate correlation.",
            "feedback": "A side length may belong to another correlation but does not replace $A_s/P$."
          },
          {
            "id": "round",
            "label": "Use $\\sqrt{A_s}$ because it also has length units.",
            "feedback": "For a square, $\\sqrt{A_s}$ is four times $A_s/P$, making Ra 64 times as large."
          },
          {
            "id": "valid",
            "label": "Calculate $L_c=A_s/P$ from one plate face and its perimeter.",
            "feedback": "The reference length must follow the correlation’s definition, not merely have the correct units."
          }
        ],
        "explanation": "When a horizontal-plate correlation uses $L_c=A_s/P$, use that length in both $Ra_{L_c}$ and $Nu_{L_c}$. For a square of side $a$, $L_c=a^2/(4a)=a/4$. The hot surface orientation also determines which correlation applies.",
        "hint": "Write the area and perimeter first."
      }
    ],
    "guidedTasks": [
      {
        "id": "ht-m11-guided",
        "title": "Check a classmate’s step",
        "prompt": "Find the first invalid decision, then explain its correction.",
        "workSample": "A classmate treats plate height as A/P for a horizontal plate without computing perimeter.",
        "question": {
          "prompt": "A classmate treats plate height as A/P for a horizontal plate without computing perimeter. What should we correct first?",
          "options": [
            {
              "id": "numbers",
              "label": "Use the longest side in every horizontal-plate correlation.",
              "feedback": "A side length may belong to another correlation but does not replace $A_s/P$."
            },
            {
              "id": "round",
              "label": "Use $\\sqrt{A_s}$ because it also has length units.",
              "feedback": "For a square, $\\sqrt{A_s}$ is four times $A_s/P$, making Ra 64 times as large."
            },
            {
              "id": "valid",
              "label": "Calculate $L_c=A_s/P$ from one plate face and its perimeter.",
              "feedback": "The reference length must follow the correlation’s definition, not merely have the correct units."
            }
          ],
          "explanation": "When a horizontal-plate correlation uses $L_c=A_s/P$, use that length in both $Ra_{L_c}$ and $Nu_{L_c}$. For a square of side $a$, $L_c=a^2/(4a)=a/4$. The hot surface orientation also determines which correlation applies.",
          "hint": "Write the area and perimeter first."
        }
      }
    ],
    "essayTasks": [
      {
        "id": "ht-m11-essay",
        "title": "Explain the approach without recalculating",
        "prompt": "A hot plate sits in still fluid. What drives flow without a pump? Organize your response as KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, and ANALYSIS. Draw a labeled schematic and explain the most error-prone decision.",
        "sections": [
          "KNOWN",
          "FIND",
          "SCHEMATIC",
          "GIVEN DATA",
          "ENGINEERING MODELS",
          "ANALYSIS"
        ],
        "hints": [
          "Start with the known and requested quantities.",
          "Vertical-plate reference length is height. Many horizontal-plate correlations use A/P. Properties usually follow film temperature.",
          "Write the balance, choose the constitutive relation or correlation, then check the result."
        ],
        "rubric": [
          {
            "id": "model",
            "label": "Model and boundaries",
            "fullCredit": "Vertical-plate reference length is height. Many horizontal-plate correlations use A/P. Properties usually follow film temperature."
          },
          {
            "id": "reasoning",
            "label": "Reasoning",
            "fullCredit": "A hot plate facing upward and one facing downward do not use the same correlation. A large Ra can also invalidate a laminar assumption. If an exam equation conflicts with the calculated Ra, show the formal result and state its limit. For mixed convection, $Gr/Re^2$ helps assess buoyancy."
          },
          {
            "id": "check",
            "label": "Result check",
            "fullCredit": "I check surface orientation, reference length, and Ra."
          }
        ],
        "verifiedOutline": "**KNOWN.** A hot plate sits in still fluid. What drives flow without a pump?\n\n**FIND.** I check surface orientation, reference length, and Ra.\n\n**SCHEMATIC.** Use the lesson’s concept schematic, then label boundaries and transfer directions.\n\n**GIVEN DATA.** Use only the case data. Identify any additional data still needed.\n\n**ENGINEERING MODELS.** Vertical-plate reference length is height. Many horizontal-plate correlations use A/P. Properties usually follow film temperature.\n\n**ANALYSIS.** A hot plate facing upward and one facing downward do not use the same correlation. A large Ra can also invalidate a laminar assumption. If an exam equation conflicts with the calculated Ra, show the formal result and state its limit. For mixed convection, $Gr/Re^2$ helps assess buoyancy.\n\nA square plate of side 0.4 m has $A/P=0.16/1.6=0.1\\,\\mathrm m$. Using 0.4 m increases Ra by $(0.4/0.1)^3=64$. Reference length can change the model decision.\n\n[MS3103_PindahPanasMassa-11-2024.pdf](https://drive.google.com/file/d/1olssQ78xc202U3buu-_sGNdaLGzKYMwJ/view)"
      }
    ]
  },
  "ht-m12-material": {
    "title": "Boiling and condensation",
    "tags": [
      "m12"
    ],
    "examHook": {
      "prompt": "Heater power keeps rising. Why can its surface become hotter after heat-removal ability drops?",
      "targetOutcome": "Choose a model, explain its conditions, and check its result."
    },
    "body": "Phase change carries latent heat. In **nucleate boiling**, bubbles help remove heat. Beyond critical heat flux, vapor can hinder liquid contact with the surface. In **film condensation**, a liquid layer adds resistance. Identify the regime before choosing a correlation.",
    "keyFormula": {
      "label": "Main relation",
      "note": "Use saturation temperature at the operating pressure, not always 100°C. Rohsenow needs liquid properties and the fluid-surface constant."
    },
    "microUnits": [
      {
        "id": "ht-m12-model",
        "title": "Choose the model from the conditions",
        "intuition": "Phase change carries latent heat. In **nucleate boiling**, bubbles help remove heat. Beyond critical heat flux, vapor can hinder liquid contact with the surface. In **film condensation**, a liquid layer adds resistance. Identify the regime before choosing a correlation.",
        "formal": "$$\n\\dot m=\\frac{q}{h_{fg}},\\qquad \\Delta T_e=T_s-T_{sat}\n$$",
        "validityBounds": "Use saturation temperature at the operating pressure, not always 100°C. Rohsenow needs liquid properties and the fluid-surface constant.",
        "decisionCheck": {
          "prompt": "The table supplies neither liquid k nor Pr for Rohsenow. What should we report?",
          "options": [
            {
              "id": "o1",
              "label": "A conditional result and the missing property.",
              "feedback": "Substitution cannot resolve missing data. Keep the critical limit separate from the operating condition."
            },
            {
              "id": "o2",
              "label": "A definite value using an invented Pr.",
              "feedback": "Check the model conditions: Use saturation temperature at the operating pressure, not always 100°C. Rohsenow needs liquid properties and the fluid-surface constant."
            },
            {
              "id": "o3",
              "label": "Critical flux as operating flux.",
              "feedback": "Check the model conditions: Use saturation temperature at the operating pressure, not always 100°C. Rohsenow needs liquid properties and the fluid-surface constant."
            }
          ],
          "hint": "Use saturation temperature at the operating pressure, not always 100°C. Rohsenow needs liquid properties and the fluid-surface constant.",
          "explanation": "Substitution cannot resolve missing data. Keep the critical limit separate from the operating condition."
        }
      },
      {
        "id": "ht-m12-limits",
        "title": "Check properties and surface arrangement",
        "intuition": "Rohsenow gives $q^{\\prime\\prime}\\propto[\\Delta T_e/(C_{sf}h_{fg}Pr_l^n)]^3$ for fixed properties. Missing liquid k can leave Pr and the result undetermined. In condensation, the film thickens downward. A vertical tube bank can add condensate to lower tubes.",
        "formal": "If latent heat is $h_{fg}=2.0\\times10^6\\,\\mathrm{J/kg}$ and 2 kW actually vaporizes liquid, $\\dot m=2000/(2.0\\times10^6)=0.001\\,\\mathrm{kg/s}$. Sensible heating is not included in that figure.",
        "validityBounds": "Use saturation temperature at the operating pressure, not always 100°C. Rohsenow needs liquid properties and the fluid-surface constant."
      }
    ],
    "derivations": [
      {
        "id": "ht-m12-flow",
        "title": "Working sequence and checks",
        "content": "1. Identify the system and target quantities.\n2. List data, units, and sources.\n3. Choose a model and test its conditions.\n4. Write the symbolic relation before substitution.\n5. Check dimensions, direction, and limiting behavior.\n\nEquations and model conditions follow [MS3103_PindahPanasMassa-12-2024.pdf](https://drive.google.com/file/d/13GUmZeO6I74Bj3UDZtmjiaq0asO6bfxo/view)."
      }
    ],
    "checkpoints": [
      "I distinguish bulk temperature, saturation temperature, superheat, and the critical limit.",
      "I can explain the model choice before entering numbers."
    ],
    "simulation": {
      "title": "Concept schematic",
      "caption": "Concept schematic, not to scale. Learning example values are not exam data.",
      "params": []
    }
  },
  "ht-m12-practice": {
    "title": "Practice model choices",
    "tags": [
      "m12"
    ],
    "intro": "Explain your reasoning before opening the solution. Equations are available; focus on model choice and its conditions.",
    "questions": [
      {
        "id": "ht-m12-decision",
        "prompt": "The table supplies neither liquid k nor Pr for Rohsenow. What should we report?",
        "options": [
          {
            "id": "o1",
            "label": "A conditional result and the missing property.",
            "feedback": "Substitution cannot resolve missing data. Keep the critical limit separate from the operating condition."
          },
          {
            "id": "o2",
            "label": "A definite value using an invented Pr.",
            "feedback": "Check the model conditions: Use saturation temperature at the operating pressure, not always 100°C. Rohsenow needs liquid properties and the fluid-surface constant."
          },
          {
            "id": "o3",
            "label": "Critical flux as operating flux.",
            "feedback": "Check the model conditions: Use saturation temperature at the operating pressure, not always 100°C. Rohsenow needs liquid properties and the fluid-surface constant."
          }
        ],
        "hint": "Use saturation temperature at the operating pressure, not always 100°C. Rohsenow needs liquid properties and the fluid-surface constant.",
        "explanation": "Substitution cannot resolve missing data. Keep the critical limit separate from the operating condition."
      },
      {
        "id": "ht-m12-error",
        "prompt": "A classmate uses bulk water temperature as saturation temperature in surface superheat. What should we correct first?",
        "options": [
          {
            "id": "round",
            "label": "Use 100°C as saturation temperature at every pressure.",
            "feedback": "Saturation temperature changes with pressure; 100°C is an approximation for water at 1 atm."
          },
          {
            "id": "valid",
            "label": "Find $T_{sat}$ at the operating pressure, then calculate $\\Delta T_e=T_s-T_{sat}$.",
            "feedback": "Saturation temperature describes phase equilibrium at the operating pressure."
          },
          {
            "id": "numbers",
            "label": "Use $T_s-T_b$ as superheat even when the bulk liquid is below saturation.",
            "feedback": "$T_s-T_b$ is the difference from the bulk liquid, not excess above saturation."
          }
        ],
        "explanation": "Surface superheat is $T_s-T_{sat}(p)$. For subcooled liquid, $T_b<T_{sat}$, so $T_s-T_b$ is larger. Local boiling can begin before the whole bulk liquid reaches saturation; the correlation must still match those conditions.",
        "hint": "Distinguish surface, bulk, and saturation temperatures."
      }
    ],
    "guidedTasks": [
      {
        "id": "ht-m12-guided",
        "title": "Check a classmate’s step",
        "prompt": "Find the first invalid decision, then explain its correction.",
        "workSample": "A classmate uses bulk water temperature as saturation temperature in surface superheat.",
        "question": {
          "prompt": "A classmate uses bulk water temperature as saturation temperature in surface superheat. What should we correct first?",
          "options": [
            {
              "id": "round",
              "label": "Use 100°C as saturation temperature at every pressure.",
              "feedback": "Saturation temperature changes with pressure; 100°C is an approximation for water at 1 atm."
            },
            {
              "id": "valid",
              "label": "Find $T_{sat}$ at the operating pressure, then calculate $\\Delta T_e=T_s-T_{sat}$.",
              "feedback": "Saturation temperature describes phase equilibrium at the operating pressure."
            },
            {
              "id": "numbers",
              "label": "Use $T_s-T_b$ as superheat even when the bulk liquid is below saturation.",
              "feedback": "$T_s-T_b$ is the difference from the bulk liquid, not excess above saturation."
            }
          ],
          "explanation": "Surface superheat is $T_s-T_{sat}(p)$. For subcooled liquid, $T_b<T_{sat}$, so $T_s-T_b$ is larger. Local boiling can begin before the whole bulk liquid reaches saturation; the correlation must still match those conditions.",
          "hint": "Distinguish surface, bulk, and saturation temperatures."
        }
      }
    ],
    "essayTasks": [
      {
        "id": "ht-m12-essay",
        "title": "Explain the approach without recalculating",
        "prompt": "Heater power keeps rising. Why can its surface become hotter after heat-removal ability drops? Organize your response as KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, and ANALYSIS. Draw a labeled schematic and explain the most error-prone decision.",
        "sections": [
          "KNOWN",
          "FIND",
          "SCHEMATIC",
          "GIVEN DATA",
          "ENGINEERING MODELS",
          "ANALYSIS"
        ],
        "hints": [
          "Start with the known and requested quantities.",
          "Use saturation temperature at the operating pressure, not always 100°C. Rohsenow needs liquid properties and the fluid-surface constant.",
          "Write the balance, choose the constitutive relation or correlation, then check the result."
        ],
        "rubric": [
          {
            "id": "model",
            "label": "Model and boundaries",
            "fullCredit": "Use saturation temperature at the operating pressure, not always 100°C. Rohsenow needs liquid properties and the fluid-surface constant."
          },
          {
            "id": "reasoning",
            "label": "Reasoning",
            "fullCredit": "Rohsenow gives $q^{\\prime\\prime}\\propto[\\Delta T_e/(C_{sf}h_{fg}Pr_l^n)]^3$ for fixed properties. Missing liquid k can leave Pr and the result undetermined. In condensation, the film thickens downward. A vertical tube bank can add condensate to lower tubes."
          },
          {
            "id": "check",
            "label": "Result check",
            "fullCredit": "I distinguish bulk temperature, saturation temperature, superheat, and the critical limit."
          }
        ],
        "verifiedOutline": "**KNOWN.** Heater power keeps rising. Why can its surface become hotter after heat-removal ability drops?\n\n**FIND.** I distinguish bulk temperature, saturation temperature, superheat, and the critical limit.\n\n**SCHEMATIC.** Use the lesson’s concept schematic, then label boundaries and transfer directions.\n\n**GIVEN DATA.** Use only the case data. Identify any additional data still needed.\n\n**ENGINEERING MODELS.** Use saturation temperature at the operating pressure, not always 100°C. Rohsenow needs liquid properties and the fluid-surface constant.\n\n**ANALYSIS.** Rohsenow gives $q^{\\prime\\prime}\\propto[\\Delta T_e/(C_{sf}h_{fg}Pr_l^n)]^3$ for fixed properties. Missing liquid k can leave Pr and the result undetermined. In condensation, the film thickens downward. A vertical tube bank can add condensate to lower tubes.\n\nIf latent heat is $h_{fg}=2.0\\times10^6\\,\\mathrm{J/kg}$ and 2 kW actually vaporizes liquid, $\\dot m=2000/(2.0\\times10^6)=0.001\\,\\mathrm{kg/s}$. Sensible heating is not included in that figure.\n\n[MS3103_PindahPanasMassa-12-2024.pdf](https://drive.google.com/file/d/13GUmZeO6I74Bj3UDZtmjiaq0asO6bfxo/view)"
      }
    ]
  },
  "ht-m13-material": {
    "title": "Heat exchangers: LMTD and effectiveness",
    "tags": [
      "m13"
    ],
    "examHook": {
      "prompt": "Both inlet temperatures are known, but outlet temperatures are missing. Which method is more direct?",
      "targetOutcome": "Choose a model, explain its conditions, and check its result."
    },
    "body": "Two streams exchange heat through a wall. Energy balances link inlet and outlet temperatures. **LMTD** suits cases with known end temperature differences. **Effectiveness-NTU** is more direct when area, U, and inlet temperatures are known but outlets are not. Choose from the available data.",
    "keyFormula": {
      "label": "Main relation",
      "note": "These balances assume steady state, negligible external losses, and no work. With phase change, use the appropriate enthalpy change."
    },
    "microUnits": [
      {
        "id": "ht-m13-model",
        "title": "Choose the model from the conditions",
        "intuition": "Two streams exchange heat through a wall. Energy balances link inlet and outlet temperatures. **LMTD** suits cases with known end temperature differences. **Effectiveness-NTU** is more direct when area, U, and inlet temperatures are known but outlets are not. Choose from the available data.",
        "formal": "$$\nq=C_h(T_{h,i}-T_{h,o})=C_c(T_{c,o}-T_{c,i}),\\quad C=\\dot mc_p\n$$",
        "validityBounds": "These balances assume steady state, negligible external losses, and no work. With phase change, use the appropriate enthalpy change.",
        "decisionCheck": {
          "prompt": "UA and both inlet temperatures are known, but outlet temperatures are unknown. Which is the best starting choice?",
          "options": [
            {
              "id": "o1",
              "label": "Use effectiveness-NTU and energy balances.",
              "feedback": "NTU uses the available data. Outlet temperatures follow from q and stream capacities."
            },
            {
              "id": "o2",
              "label": "Guess both outlets and treat them as fixed data.",
              "feedback": "Check the model conditions: These balances assume steady state, negligible external losses, and no work. With phase change, use the appropriate enthalpy change."
            },
            {
              "id": "o3",
              "label": "Use the inlet temperature difference at every location.",
              "feedback": "Check the model conditions: These balances assume steady state, negligible external losses, and no work. With phase change, use the appropriate enthalpy change."
            }
          ],
          "hint": "These balances assume steady state, negligible external losses, and no work. With phase change, use the appropriate enthalpy change.",
          "explanation": "NTU uses the available data. Outlet temperatures follow from q and stream capacities."
        }
      },
      {
        "id": "ht-m13-limits",
        "title": "Pair endpoint temperatures by flow direction",
        "intuition": "For counterflow, $\\Delta T_1=T_{h,i}-T_{c,o}$ and $\\Delta T_2=T_{h,o}-T_{c,i}$. Then $\\Delta T_{lm}=(\\Delta T_1-\\Delta T_2)/\\ln(\\Delta T_1/\\Delta T_2)$. NTU uses $\\varepsilon=q/[C_{min}(T_{h,i}-T_{c,i})]$, $NTU=UA/C_{min}$, and $C_r=C_{min}/C_{max}$.",
        "formal": "With $C_h=2\\,\\mathrm{kW/K}$, $C_c=3\\,\\mathrm{kW/K}$, a 60 K inlet difference, and $\\varepsilon=0.7$, $q=0.7(2)(60)=84\\,\\mathrm{kW}$. The hot stream cools by 42 K; the cold stream warms by 28 K. Both balances give the same q.",
        "validityBounds": "These balances assume steady state, negligible external losses, and no work. With phase change, use the appropriate enthalpy change."
      }
    ],
    "derivations": [
      {
        "id": "ht-m13-flow",
        "title": "Working sequence and checks",
        "content": "1. Identify the system and target quantities.\n2. List data, units, and sources.\n3. Choose a model and test its conditions.\n4. Write the symbolic relation before substitution.\n5. Check dimensions, direction, and limiting behavior.\n\nEquations and model conditions follow [MS3103_PindahPanasMassa-13-2024.pdf](https://drive.google.com/file/d/1ccnwg1ZMbn_afq7tPATl134xLH5Grbel/view)."
      }
    ],
    "checkpoints": [
      "I check Cmin, endpoint pairing, and both stream balances.",
      "I can explain the model choice before entering numbers."
    ],
    "simulation": {
      "title": "Concept schematic",
      "caption": "Concept schematic, not to scale. Learning example values are not exam data.",
      "params": []
    }
  },
  "ht-m13-practice": {
    "title": "Practice model choices",
    "tags": [
      "m13"
    ],
    "intro": "Explain your reasoning before opening the solution. Equations are available; focus on model choice and its conditions.",
    "questions": [
      {
        "id": "ht-m13-decision",
        "prompt": "UA and both inlet temperatures are known, but outlet temperatures are unknown. Which is the best starting choice?",
        "options": [
          {
            "id": "o1",
            "label": "Use effectiveness-NTU and energy balances.",
            "feedback": "NTU uses the available data. Outlet temperatures follow from q and stream capacities."
          },
          {
            "id": "o2",
            "label": "Guess both outlets and treat them as fixed data.",
            "feedback": "Check the model conditions: These balances assume steady state, negligible external losses, and no work. With phase change, use the appropriate enthalpy change."
          },
          {
            "id": "o3",
            "label": "Use the inlet temperature difference at every location.",
            "feedback": "Check the model conditions: These balances assume steady state, negligible external losses, and no work. With phase change, use the appropriate enthalpy change."
          }
        ],
        "hint": "These balances assume steady state, negligible external losses, and no work. With phase change, use the appropriate enthalpy change.",
        "explanation": "NTU uses the available data. Outlet temperatures follow from q and stream capacities."
      },
      {
        "id": "ht-m13-error",
        "prompt": "A classmate uses the hot-stream C as Cmin without comparing both streams. What should we correct first?",
        "options": [
          {
            "id": "valid",
            "label": "Calculate $C_h=\\dot m_hc_{p,h}$ and $C_c=\\dot m_cc_{p,c}$, then select the smaller value.",
            "feedback": "$C$ measures heat-rate change per kelvin and depends on both mass flow and specific heat."
          },
          {
            "id": "numbers",
            "label": "Choose the colder stream as $C_{min}$.",
            "feedback": "Stream temperature does not determine its heat-capacity rate."
          },
          {
            "id": "round",
            "label": "Choose the lower mass-flow stream without comparing $c_p$.",
            "feedback": "Mass flow alone is insufficient when the fluids have different specific heats."
          }
        ],
        "explanation": "For two streams without phase change, $C_{min}=\\min(\\dot m_hc_{p,h},\\dot m_cc_{p,c})$. Use it in $q_{max}=C_{min}(T_{h,i}-T_{c,i})$ and $NTU=UA/C_{min}$. The hot stream is not always $C_{min}$.",
        "hint": "Compare mass flow times specific heat for both streams."
      }
    ],
    "guidedTasks": [
      {
        "id": "ht-m13-guided",
        "title": "Check a classmate’s step",
        "prompt": "Find the first invalid decision, then explain its correction.",
        "workSample": "A classmate uses the hot-stream C as Cmin without comparing both streams.",
        "question": {
          "prompt": "A classmate uses the hot-stream C as Cmin without comparing both streams. What should we correct first?",
          "options": [
            {
              "id": "valid",
              "label": "Calculate $C_h=\\dot m_hc_{p,h}$ and $C_c=\\dot m_cc_{p,c}$, then select the smaller value.",
              "feedback": "$C$ measures heat-rate change per kelvin and depends on both mass flow and specific heat."
            },
            {
              "id": "numbers",
              "label": "Choose the colder stream as $C_{min}$.",
              "feedback": "Stream temperature does not determine its heat-capacity rate."
            },
            {
              "id": "round",
              "label": "Choose the lower mass-flow stream without comparing $c_p$.",
              "feedback": "Mass flow alone is insufficient when the fluids have different specific heats."
            }
          ],
          "explanation": "For two streams without phase change, $C_{min}=\\min(\\dot m_hc_{p,h},\\dot m_cc_{p,c})$. Use it in $q_{max}=C_{min}(T_{h,i}-T_{c,i})$ and $NTU=UA/C_{min}$. The hot stream is not always $C_{min}$.",
          "hint": "Compare mass flow times specific heat for both streams."
        }
      }
    ],
    "essayTasks": [
      {
        "id": "ht-m13-essay",
        "title": "Explain the approach without recalculating",
        "prompt": "Both inlet temperatures are known, but outlet temperatures are missing. Which method is more direct? Organize your response as KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, and ANALYSIS. Draw a labeled schematic and explain the most error-prone decision.",
        "sections": [
          "KNOWN",
          "FIND",
          "SCHEMATIC",
          "GIVEN DATA",
          "ENGINEERING MODELS",
          "ANALYSIS"
        ],
        "hints": [
          "Start with the known and requested quantities.",
          "These balances assume steady state, negligible external losses, and no work. With phase change, use the appropriate enthalpy change.",
          "Write the balance, choose the constitutive relation or correlation, then check the result."
        ],
        "rubric": [
          {
            "id": "model",
            "label": "Model and boundaries",
            "fullCredit": "These balances assume steady state, negligible external losses, and no work. With phase change, use the appropriate enthalpy change."
          },
          {
            "id": "reasoning",
            "label": "Reasoning",
            "fullCredit": "For counterflow, $\\Delta T_1=T_{h,i}-T_{c,o}$ and $\\Delta T_2=T_{h,o}-T_{c,i}$. Then $\\Delta T_{lm}=(\\Delta T_1-\\Delta T_2)/\\ln(\\Delta T_1/\\Delta T_2)$. NTU uses $\\varepsilon=q/[C_{min}(T_{h,i}-T_{c,i})]$, $NTU=UA/C_{min}$, and $C_r=C_{min}/C_{max}$."
          },
          {
            "id": "check",
            "label": "Result check",
            "fullCredit": "I check Cmin, endpoint pairing, and both stream balances."
          }
        ],
        "verifiedOutline": "**KNOWN.** Both inlet temperatures are known, but outlet temperatures are missing. Which method is more direct?\n\n**FIND.** I check Cmin, endpoint pairing, and both stream balances.\n\n**SCHEMATIC.** Use the lesson’s concept schematic, then label boundaries and transfer directions.\n\n**GIVEN DATA.** Use only the case data. Identify any additional data still needed.\n\n**ENGINEERING MODELS.** These balances assume steady state, negligible external losses, and no work. With phase change, use the appropriate enthalpy change.\n\n**ANALYSIS.** For counterflow, $\\Delta T_1=T_{h,i}-T_{c,o}$ and $\\Delta T_2=T_{h,o}-T_{c,i}$. Then $\\Delta T_{lm}=(\\Delta T_1-\\Delta T_2)/\\ln(\\Delta T_1/\\Delta T_2)$. NTU uses $\\varepsilon=q/[C_{min}(T_{h,i}-T_{c,i})]$, $NTU=UA/C_{min}$, and $C_r=C_{min}/C_{max}$.\n\nWith $C_h=2\\,\\mathrm{kW/K}$, $C_c=3\\,\\mathrm{kW/K}$, a 60 K inlet difference, and $\\varepsilon=0.7$, $q=0.7(2)(60)=84\\,\\mathrm{kW}$. The hot stream cools by 42 K; the cold stream warms by 28 K. Both balances give the same q.\n\n[MS3103_PindahPanasMassa-13-2024.pdf](https://drive.google.com/file/d/1ccnwg1ZMbn_afq7tPATl134xLH5Grbel/view)"
      }
    ]
  },
  "ht-m14-material": {
    "title": "Surface radiation and wavelength bands",
    "tags": [
      "m14"
    ],
    "examHook": {
      "prompt": "A detector accepts only one wavelength band. Why does εσT⁴ not directly give band power?",
      "targetOutcome": "Choose a model, explain its conditions, and check its result."
    },
    "body": "A body emits energy across many wavelengths. **Total emissive power** is emitted radiant power per surface area, in W/m², integrated over the full spectrum. The **blackbody radiation fraction** F gives the energy fraction below a chosen wavelength. For a band, we subtract two fractions. Distinguish surface emission from net heat after incoming radiation is included.",
    "keyFormula": {
      "label": "Main relation",
      "note": "This band form assumes constant emissivity within the band. Use T in K and the table’s wavelength unit, usually μm."
    },
    "microUnits": [
      {
        "id": "ht-m14-model",
        "title": "Choose the model from the conditions",
        "intuition": "A body emits energy across many wavelengths. **Total emissive power** is emitted radiant power per surface area, in W/m², integrated over the full spectrum. The **blackbody radiation fraction** F gives the energy fraction below a chosen wavelength. For a band, we subtract two fractions. Distinguish surface emission from net heat after incoming radiation is included.",
        "formal": "$$\nE_b=\\sigma T^4,\\qquad E_{\\lambda_1-\\lambda_2}=\\varepsilon\\sigma T^4\\left[F(\\lambda_2T)-F(\\lambda_1T)\\right]\n$$",
        "validityBounds": "This band form assumes constant emissivity within the band. Use T in K and the table’s wavelength unit, usually μm.",
        "decisionCheck": {
          "prompt": "A table uses λT in μm·K, but the question prints mm. What should we do?",
          "options": [
            {
              "id": "o1",
              "label": "Use consistent table units and state if μm is only a proposed correction.",
              "feedback": "mm can be converted to μm. If the context suggests a typo, separate the literal result from the corrected interpretation."
            },
            {
              "id": "o2",
              "label": "Change the unit silently.",
              "feedback": "Check the model conditions: This band form assumes constant emissivity within the band. Use T in K and the table’s wavelength unit, usually μm."
            },
            {
              "id": "o3",
              "label": "Mix mm and μm because both measure length.",
              "feedback": "Check the model conditions: This band form assumes constant emissivity within the band. Use T in K and the table’s wavelength unit, usually μm."
            }
          ],
          "hint": "This band form assumes constant emissivity within the band. Use T in K and the table’s wavelength unit, usually μm.",
          "explanation": "mm and μm change λT by a factor of one thousand. Convert units correctly; if a typo is suspected, explain the reason and label the conditional result."
        }
      },
      {
        "id": "ht-m14-limits",
        "title": "Separate radiation properties and quantities",
        "intuition": "Irradiation G is incident radiant power per area. Radiosity J is the radiant power leaving per area, including emission and reflection. For an opaque diffuse-gray surface, $J=\\varepsilon\\sigma T^4+(1-\\varepsilon)G$ and $q^{\\prime\\prime}=J-G$. Properties satisfy $\\alpha+\\rho+\\tau=1$. For an opaque surface, $\\tau=0$. Kirchhoff’s law needs the appropriate spectral and equilibrium conditions.",
        "formal": "If a table gives $F_1=0.30$ and $F_2=0.65$, the band contains 35% of blackbody emission. At gray emissivity 0.8, band power is $0.8(0.35)A\\sigma T^4$. We subtract fractions, not wavelengths.",
        "validityBounds": "This band form assumes constant emissivity within the band. Use T in K and the table’s wavelength unit, usually μm."
      }
    ],
    "derivations": [
      {
        "id": "ht-m14-flow",
        "title": "Working sequence and checks",
        "content": "1. Identify the system and target quantities.\n2. List data, units, and sources.\n3. Choose a model and test its conditions.\n4. Write the symbolic relation before substitution.\n5. Check dimensions, direction, and limiting behavior.\n\nEquations and model conditions follow [MS3103_PindahPanasMassa-14-2024.pdf](https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view)."
      }
    ],
    "checkpoints": [
      "I distinguish emission, irradiation, radiosity, and net heat.",
      "I can explain the model choice before entering numbers."
    ],
    "simulation": {
      "title": "Concept schematic",
      "caption": "Concept schematic, not to scale. Learning example values are not exam data.",
      "params": []
    }
  },
  "ht-m14-practice": {
    "title": "Practice model choices",
    "tags": [
      "m14"
    ],
    "intro": "Explain your reasoning before opening the solution. Equations are available; focus on model choice and its conditions.",
    "questions": [
      {
        "id": "ht-m14-decision",
        "prompt": "A table uses λT in μm·K, but the question prints mm. What should we do?",
        "options": [
          {
            "id": "o1",
            "label": "Use consistent table units and state if μm is only a proposed correction.",
            "feedback": "mm can be converted to μm. If the context suggests a typo, separate the literal result from the corrected interpretation."
          },
          {
            "id": "o2",
            "label": "Change the unit silently.",
            "feedback": "Check the model conditions: This band form assumes constant emissivity within the band. Use T in K and the table’s wavelength unit, usually μm."
          },
          {
            "id": "o3",
            "label": "Mix mm and μm because both measure length.",
            "feedback": "Check the model conditions: This band form assumes constant emissivity within the band. Use T in K and the table’s wavelength unit, usually μm."
          }
        ],
        "hint": "This band form assumes constant emissivity within the band. Use T in K and the table’s wavelength unit, usually μm.",
        "explanation": "mm and μm change λT by a factor of one thousand. Convert units correctly; if a typo is suspected, explain the reason and label the conditional result."
      },
      {
        "id": "ht-m14-error",
        "prompt": "A classmate uses Celsius in the fourth power of the Stefan-Boltzmann law. What should we correct first?",
        "options": [
          {
            "id": "numbers",
            "label": "Raise Celsius to the fourth power, then add 273.15.",
            "feedback": "Raising to a power and adding 273.15 are not interchangeable operations."
          },
          {
            "id": "round",
            "label": "Raise only the temperature difference to the fourth power: $(T_s-T_{sur})^4$.",
            "feedback": "Net heat transfer uses $T_s^4-T_{sur}^4$, not $(T_s-T_{sur})^4$."
          },
          {
            "id": "valid",
            "label": "Convert every temperature to kelvin before calculating $T^4$.",
            "feedback": "The Stefan-Boltzmann law uses absolute temperature; conversion must precede exponentiation."
          }
        ],
        "explanation": "Use $T_K=T_{^\\circ C}+273.15$. Gray-surface emission per area is $E=\\varepsilon\\sigma T_K^4$. For a small surface in large surroundings satisfying the model, net heat transfer is $\\varepsilon\\sigma A(T_s^4-T_{sur}^4)$ with both temperatures in kelvin.",
        "hint": "Identify emission versus net heat transfer, then check the temperature scale."
      }
    ],
    "guidedTasks": [
      {
        "id": "ht-m14-guided",
        "title": "Check a classmate’s step",
        "prompt": "Find the first invalid decision, then explain its correction.",
        "workSample": "A classmate uses Celsius in the fourth power of the Stefan-Boltzmann law.",
        "question": {
          "prompt": "A classmate uses Celsius in the fourth power of the Stefan-Boltzmann law. What should we correct first?",
          "options": [
            {
              "id": "numbers",
              "label": "Raise Celsius to the fourth power, then add 273.15.",
              "feedback": "Raising to a power and adding 273.15 are not interchangeable operations."
            },
            {
              "id": "round",
              "label": "Raise only the temperature difference to the fourth power: $(T_s-T_{sur})^4$.",
              "feedback": "Net heat transfer uses $T_s^4-T_{sur}^4$, not $(T_s-T_{sur})^4$."
            },
            {
              "id": "valid",
              "label": "Convert every temperature to kelvin before calculating $T^4$.",
              "feedback": "The Stefan-Boltzmann law uses absolute temperature; conversion must precede exponentiation."
            }
          ],
          "explanation": "Use $T_K=T_{^\\circ C}+273.15$. Gray-surface emission per area is $E=\\varepsilon\\sigma T_K^4$. For a small surface in large surroundings satisfying the model, net heat transfer is $\\varepsilon\\sigma A(T_s^4-T_{sur}^4)$ with both temperatures in kelvin.",
          "hint": "Identify emission versus net heat transfer, then check the temperature scale."
        }
      }
    ],
    "essayTasks": [
      {
        "id": "ht-m14-essay",
        "title": "Explain the approach without recalculating",
        "prompt": "A detector accepts only one wavelength band. Why does εσT⁴ not directly give band power? Organize your response as KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, and ANALYSIS. Draw a labeled schematic and explain the most error-prone decision.",
        "sections": [
          "KNOWN",
          "FIND",
          "SCHEMATIC",
          "GIVEN DATA",
          "ENGINEERING MODELS",
          "ANALYSIS"
        ],
        "hints": [
          "Start with the known and requested quantities.",
          "This band form assumes constant emissivity within the band. Use T in K and the table’s wavelength unit, usually μm.",
          "Write the balance, choose the constitutive relation or correlation, then check the result."
        ],
        "rubric": [
          {
            "id": "model",
            "label": "Model and boundaries",
            "fullCredit": "This band form assumes constant emissivity within the band. Use T in K and the table’s wavelength unit, usually μm."
          },
          {
            "id": "reasoning",
            "label": "Reasoning",
            "fullCredit": "Irradiation G is incident radiant power per area. Radiosity J is the radiant power leaving per area, including emission and reflection. For an opaque diffuse-gray surface, $J=\\varepsilon\\sigma T^4+(1-\\varepsilon)G$ and $q^{\\prime\\prime}=J-G$. Properties satisfy $\\alpha+\\rho+\\tau=1$. For an opaque surface, $\\tau=0$. Kirchhoff’s law needs the appropriate spectral and equilibrium conditions."
          },
          {
            "id": "check",
            "label": "Result check",
            "fullCredit": "I distinguish emission, irradiation, radiosity, and net heat."
          }
        ],
        "verifiedOutline": "**KNOWN.** A detector accepts only one wavelength band. Why does εσT⁴ not directly give band power?\n\n**FIND.** I distinguish emission, irradiation, radiosity, and net heat.\n\n**SCHEMATIC.** Use the lesson’s concept schematic, then label boundaries and transfer directions.\n\n**GIVEN DATA.** Use only the case data. Identify any additional data still needed.\n\n**ENGINEERING MODELS.** This band form assumes constant emissivity within the band. Use T in K and the table’s wavelength unit, usually μm.\n\n**ANALYSIS.** Irradiation G is incident radiant power per area. Radiosity J is the radiant power leaving per area, including emission and reflection. For an opaque diffuse-gray surface, $J=\\varepsilon\\sigma T^4+(1-\\varepsilon)G$ and $q^{\\prime\\prime}=J-G$. Properties satisfy $\\alpha+\\rho+\\tau=1$. For an opaque surface, $\\tau=0$. Kirchhoff’s law needs the appropriate spectral and equilibrium conditions.\n\nIf a table gives $F_1=0.30$ and $F_2=0.65$, the band contains 35% of blackbody emission. At gray emissivity 0.8, band power is $0.8(0.35)A\\sigma T^4$. We subtract fractions, not wavelengths.\n\n[MS3103_PindahPanasMassa-14-2024.pdf](https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view)"
      }
    ]
  },
  "ht-m15-material": {
    "title": "Radiation exchange and view factors",
    "tags": [
      "m15"
    ],
    "examHook": {
      "prompt": "Two concentric cylinders have unequal areas. Are their view factors equal in both directions?",
      "targetOutcome": "Choose a model, explain its conditions, and check its result."
    },
    "body": "Only part of the radiation leaving one surface reaches another. A **view factor** F is the fraction directly reaching the target surface. Geometry, not temperature, determines it. We use reciprocity and the summation rule before writing radiosity balances.",
    "keyFormula": {
      "label": "Main relation",
      "note": "The sum equals one for a closed enclosure, including openings modeled as surfaces. A concave surface can see itself."
    },
    "microUnits": [
      {
        "id": "ht-m15-model",
        "title": "Choose the model from the conditions",
        "intuition": "Only part of the radiation leaving one surface reaches another. A **view factor** F is the fraction directly reaching the target surface. Geometry, not temperature, determines it. We use reciprocity and the summation rule before writing radiosity balances.",
        "formal": "$$\nA_iF_{ij}=A_jF_{ji},\\qquad \\sum_jF_{ij}=1\n$$",
        "validityBounds": "The sum equals one for a closed enclosure, including openings modeled as surfaces. A concave surface can see itself.",
        "decisionCheck": {
          "prompt": "Two long concentric cylinders form a radiation enclosure. Surface 1 is the outside of the inner cylinder; surface 2 is the inside of the outer cylinder. Neglect the ends so $F_{12}=1$. If $A_2=2A_1$, what is $F_{21}$?",
          "options": [
            {
              "id": "o1",
              "label": "0.5, from reciprocity.",
              "feedback": "A1F12=A2F21 gives F21=A1/A2=0.5. A view factor cannot exceed one."
            },
            {
              "id": "o2",
              "label": "1, because F12=1.",
              "feedback": "Check the model conditions: The sum equals one for a closed enclosure, including openings modeled as surfaces. A concave surface can see itself."
            },
            {
              "id": "o3",
              "label": "2, because outer area doubles.",
              "feedback": "Check the model conditions: The sum equals one for a closed enclosure, including openings modeled as surfaces. A concave surface can see itself."
            }
          ],
          "hint": "The sum equals one for a closed enclosure, including openings modeled as surfaces. A concave surface can see itself.",
          "explanation": "A1F12=A2F21 gives F21=A1/A2=0.5. A view factor cannot exceed one."
        }
      },
      {
        "id": "ht-m15-limits",
        "title": "Combine surface and space resistances",
        "intuition": "For a closed enclosure of two opaque diffuse gray surfaces, each at a uniform temperature, $q=(\\sigma T_1^4-\\sigma T_2^4)/[(1-\\varepsilon_1)/(A_1\\varepsilon_1)+1/(A_1F_{12})+(1-\\varepsilon_2)/(A_2\\varepsilon_2)]$. An adiabatic reradiating wall satisfies $J=G=\\sigma T^4$ for positive emissivity. Reflectivity alone does not determine its temperature.",
        "formal": "For two large black plates, $F_{12}=1$ and surface resistances vanish. Thus $q/A=\\sigma(T_1^4-T_2^4)$. Equal temperatures give zero net heat even though each plate still emits radiation.",
        "validityBounds": "The sum equals one for a closed enclosure, including openings modeled as surfaces. A concave surface can see itself."
      }
    ],
    "derivations": [
      {
        "id": "ht-m15-flow",
        "title": "Working sequence and checks",
        "content": "1. Identify the system and target quantities.\n2. List data, units, and sources.\n3. Choose a model and test its conditions.\n4. Write the symbolic relation before substitution.\n5. Check dimensions, direction, and limiting behavior.\n\nEquations and model conditions follow [MS3103_PindahPanasMassa-15-2024.pdf](https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view)."
      }
    ],
    "checkpoints": [
      "I check view-factor sums and each surface balance.",
      "I can explain the model choice before entering numbers."
    ],
    "simulation": {
      "title": "Concept schematic",
      "caption": "Concept schematic, not to scale. Learning example values are not exam data.",
      "params": []
    }
  },
  "ht-m15-practice": {
    "title": "Practice model choices",
    "tags": [
      "m15"
    ],
    "intro": "Explain your reasoning before opening the solution. Equations are available; focus on model choice and its conditions.",
    "questions": [
      {
        "id": "ht-m15-decision",
        "prompt": "Two long concentric cylinders form a radiation enclosure. Surface 1 is the outside of the inner cylinder; surface 2 is the inside of the outer cylinder. Neglect the ends so $F_{12}=1$. If $A_2=2A_1$, what is $F_{21}$?",
        "options": [
          {
            "id": "o1",
            "label": "0.5, from reciprocity.",
            "feedback": "A1F12=A2F21 gives F21=A1/A2=0.5. A view factor cannot exceed one."
          },
          {
            "id": "o2",
            "label": "1, because F12=1.",
            "feedback": "Check the model conditions: The sum equals one for a closed enclosure, including openings modeled as surfaces. A concave surface can see itself."
          },
          {
            "id": "o3",
            "label": "2, because outer area doubles.",
            "feedback": "Check the model conditions: The sum equals one for a closed enclosure, including openings modeled as surfaces. A concave surface can see itself."
          }
        ],
        "hint": "The sum equals one for a closed enclosure, including openings modeled as surfaces. A concave surface can see itself.",
        "explanation": "A1F12=A2F21 gives F21=A1/A2=0.5. A view factor cannot exceed one."
      },
      {
        "id": "ht-m15-error",
        "prompt": "A classmate treats a reflective wall as adiabatic without an energy balance. What should we correct first?",
        "options": [
          {
            "id": "round",
            "label": "Set wall temperature to zero because most radiation is reflected.",
            "feedback": "High reflectivity neither fixes wall temperature nor removes its emission."
          },
          {
            "id": "valid",
            "label": "Write a wall energy balance; $q_{net}=0$ requires the stated steady adiabatic conditions.",
            "feedback": "Reflectivity is an optical property; the energy balance and boundary conditions determine net heat and temperature."
          },
          {
            "id": "numbers",
            "label": "Set $J=G$ merely because wall reflectivity is 0.95.",
            "feedback": "A wall with reflectivity 0.95 still absorbs and emits radiation."
          }
        ],
        "explanation": "A steady adiabatic gray wall satisfies $J=G$. Combining this with $J=\\varepsilon\\sigma T^4+(1-\\varepsilon)G$ gives $J=G=\\sigma T^4$ for $\\varepsilon>0$. For a perfect reflector ($\\varepsilon=0$), radiation balance alone cannot determine temperature.",
        "hint": "Check whether the wall loses heat by conduction or convection."
      }
    ],
    "guidedTasks": [
      {
        "id": "ht-m15-guided",
        "title": "Check a classmate’s step",
        "prompt": "Find the first invalid decision, then explain its correction.",
        "workSample": "A classmate treats a reflective wall as adiabatic without an energy balance.",
        "question": {
          "prompt": "A classmate treats a reflective wall as adiabatic without an energy balance. What should we correct first?",
          "options": [
            {
              "id": "round",
              "label": "Set wall temperature to zero because most radiation is reflected.",
              "feedback": "High reflectivity neither fixes wall temperature nor removes its emission."
            },
            {
              "id": "valid",
              "label": "Write a wall energy balance; $q_{net}=0$ requires the stated steady adiabatic conditions.",
              "feedback": "Reflectivity is an optical property; the energy balance and boundary conditions determine net heat and temperature."
            },
            {
              "id": "numbers",
              "label": "Set $J=G$ merely because wall reflectivity is 0.95.",
              "feedback": "A wall with reflectivity 0.95 still absorbs and emits radiation."
            }
          ],
          "explanation": "A steady adiabatic gray wall satisfies $J=G$. Combining this with $J=\\varepsilon\\sigma T^4+(1-\\varepsilon)G$ gives $J=G=\\sigma T^4$ for $\\varepsilon>0$. For a perfect reflector ($\\varepsilon=0$), radiation balance alone cannot determine temperature.",
          "hint": "Check whether the wall loses heat by conduction or convection."
        }
      }
    ],
    "essayTasks": [
      {
        "id": "ht-m15-essay",
        "title": "Explain the approach without recalculating",
        "prompt": "Two concentric cylinders have unequal areas. Are their view factors equal in both directions? Organize your response as KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, and ANALYSIS. Draw a labeled schematic and explain the most error-prone decision.",
        "sections": [
          "KNOWN",
          "FIND",
          "SCHEMATIC",
          "GIVEN DATA",
          "ENGINEERING MODELS",
          "ANALYSIS"
        ],
        "hints": [
          "Start with the known and requested quantities.",
          "The sum equals one for a closed enclosure, including openings modeled as surfaces. A concave surface can see itself.",
          "Write the balance, choose the constitutive relation or correlation, then check the result."
        ],
        "rubric": [
          {
            "id": "model",
            "label": "Model and boundaries",
            "fullCredit": "The sum equals one for a closed enclosure, including openings modeled as surfaces. A concave surface can see itself."
          },
          {
            "id": "reasoning",
            "label": "Reasoning",
            "fullCredit": "For a closed enclosure of two opaque diffuse gray surfaces, each at a uniform temperature, $q=(\\sigma T_1^4-\\sigma T_2^4)/[(1-\\varepsilon_1)/(A_1\\varepsilon_1)+1/(A_1F_{12})+(1-\\varepsilon_2)/(A_2\\varepsilon_2)]$. An adiabatic reradiating wall satisfies $J=G=\\sigma T^4$ for positive emissivity. Reflectivity alone does not determine its temperature."
          },
          {
            "id": "check",
            "label": "Result check",
            "fullCredit": "I check view-factor sums and each surface balance."
          }
        ],
        "verifiedOutline": "**KNOWN.** Two concentric cylinders have unequal areas. Are their view factors equal in both directions?\n\n**FIND.** I check view-factor sums and each surface balance.\n\n**SCHEMATIC.** Use the lesson’s concept schematic, then label boundaries and transfer directions.\n\n**GIVEN DATA.** Use only the case data. Identify any additional data still needed.\n\n**ENGINEERING MODELS.** The sum equals one for a closed enclosure, including openings modeled as surfaces. A concave surface can see itself.\n\n**ANALYSIS.** For a closed enclosure of two opaque diffuse gray surfaces, each at a uniform temperature, $q=(\\sigma T_1^4-\\sigma T_2^4)/[(1-\\varepsilon_1)/(A_1\\varepsilon_1)+1/(A_1F_{12})+(1-\\varepsilon_2)/(A_2\\varepsilon_2)]$. An adiabatic reradiating wall satisfies $J=G=\\sigma T^4$ for positive emissivity. Reflectivity alone does not determine its temperature.\n\nFor two large black plates, $F_{12}=1$ and surface resistances vanish. Thus $q/A=\\sigma(T_1^4-T_2^4)$. Equal temperatures give zero net heat even though each plate still emits radiation.\n\n[MS3103_PindahPanasMassa-15-2024.pdf](https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view)"
      }
    ]
  },
  "ht-m16-material": {
    "title": "Mass diffusion and surface reaction",
    "tags": [
      "m16"
    ],
    "examHook": {
      "prompt": "Gas carries a species to a reacting surface. Which process limits the rate: diffusion or reaction?",
      "targetOutcome": "Choose a model, explain its conditions, and check its result."
    },
    "body": "A concentration difference drives **mass diffusion**. A diffusive flux needs a molar or mass basis and a reference frame. For a dilute species in an almost stationary medium, Fick’s law gives flux from the concentration gradient. Surface reaction adds a relation between surface concentration and species consumption.",
    "keyFormula": {
      "label": "Main relation",
      "note": "The series-resistance form assumes steady 1D diffusion, constant D, a stationary film, dilute species, and first-order reaction. D has units m²/s; ks has units m/s."
    },
    "microUnits": [
      {
        "id": "ht-m16-model",
        "title": "Choose the model from the conditions",
        "intuition": "A concentration difference drives **mass diffusion**. A diffusive flux needs a molar or mass basis and a reference frame. For a dilute species in an almost stationary medium, Fick’s law gives flux from the concentration gradient. Surface reaction adds a relation between surface concentration and species consumption.",
        "formal": "$$\nN_A^{\\prime\\prime}=-D_{AB}\\frac{dC_A}{dx},\\qquad N_A^{\\prime\\prime}=\\frac{C_{A,b}}{\\delta/D_{AB}+1/k_s}\n$$",
        "validityBounds": "The series-resistance form assumes steady 1D diffusion, constant D, a stationary film, dilute species, and first-order reaction. D has units m²/s; ks has units m/s.",
        "decisionCheck": {
          "prompt": "Film resistance δ/D greatly exceeds 1/ks. Which change most directly increases flux?",
          "options": [
            {
              "id": "o1",
              "label": "Reduce diffusion-film thickness.",
              "feedback": "Diffusion limits the rate here. Speeding up an already fast reaction has little effect."
            },
            {
              "id": "o2",
              "label": "Increase ks alone without changing the film.",
              "feedback": "Check the model conditions: The series-resistance form assumes steady 1D diffusion, constant D, a stationary film, dilute species, and first-order reaction. D has units m²/s; ks has units m/s."
            },
            {
              "id": "o3",
              "label": "Remove bulk concentration from the model.",
              "feedback": "Check the model conditions: The series-resistance form assumes steady 1D diffusion, constant D, a stationary film, dilute species, and first-order reaction. D has units m²/s; ks has units m/s."
            }
          ],
          "hint": "The series-resistance form assumes steady 1D diffusion, constant D, a stationary film, dilute species, and first-order reaction. D has units m²/s; ks has units m/s.",
          "explanation": "Diffusion limits the rate here. Speeding up an already fast reaction has little effect."
        }
      },
      {
        "id": "ht-m16-limits",
        "title": "Transient diffusion needs an initial condition",
        "intuition": "For a semi-infinite body with fixed surface content, $(w-w_s)/(w_i-w_s)=\\operatorname{erf}[x/(2\\sqrt{D_{AB}t})]$. Use the same content basis for every w. A volume reaction adds a term to the diffusion equation. A surface reaction enters as a boundary condition.",
        "formal": "If $D=2\\times10^{-5}\\,\\mathrm{m^2/s}$, $\\delta=0.002\\,\\mathrm m$, $k_s=0.02\\,\\mathrm{m/s}$, and $C_b=1\\,\\mathrm{mol/m^3}$, total resistance is 150 s/m. Then $N_A^{\\prime\\prime}=0.00667\\,\\mathrm{mol/(m^2s)}$ and $C_s=N_A^{\\prime\\prime}/k_s=0.333\\,\\mathrm{mol/m^3}$.",
        "validityBounds": "The series-resistance form assumes steady 1D diffusion, constant D, a stationary film, dilute species, and first-order reaction. D has units m²/s; ks has units m/s."
      }
    ],
    "derivations": [
      {
        "id": "ht-m16-flow",
        "title": "Working sequence and checks",
        "content": "1. Identify the system and target quantities.\n2. List data, units, and sources.\n3. Choose a model and test its conditions.\n4. Write the symbolic relation before substitution.\n5. Check dimensions, direction, and limiting behavior.\n\nEquations and model conditions follow [MS3103_PindahPanasMassa-16-2024.pdf](https://drive.google.com/file/d/1q9OIO0q-zSUeLsOAJS93Dwly-Q0Utgue/view)."
      }
    ],
    "checkpoints": [
      "I distinguish volume reaction, surface reaction, and concentration basis.",
      "I can explain the model choice before entering numbers."
    ],
    "simulation": {
      "title": "Concept schematic",
      "caption": "Concept schematic, not to scale. Learning example values are not exam data.",
      "params": []
    }
  },
  "ht-m16-practice": {
    "title": "Practice model choices",
    "tags": [
      "m16"
    ],
    "intro": "Explain your reasoning before opening the solution. Equations are available; focus on model choice and its conditions.",
    "questions": [
      {
        "id": "ht-m16-decision",
        "prompt": "Film resistance δ/D greatly exceeds 1/ks. Which change most directly increases flux?",
        "options": [
          {
            "id": "o1",
            "label": "Reduce diffusion-film thickness.",
            "feedback": "Diffusion limits the rate here. Speeding up an already fast reaction has little effect."
          },
          {
            "id": "o2",
            "label": "Increase ks alone without changing the film.",
            "feedback": "Check the model conditions: The series-resistance form assumes steady 1D diffusion, constant D, a stationary film, dilute species, and first-order reaction. D has units m²/s; ks has units m/s."
          },
          {
            "id": "o3",
            "label": "Remove bulk concentration from the model.",
            "feedback": "Check the model conditions: The series-resistance form assumes steady 1D diffusion, constant D, a stationary film, dilute species, and first-order reaction. D has units m²/s; ks has units m/s."
          }
        ],
        "hint": "The series-resistance form assumes steady 1D diffusion, constant D, a stationary film, dilute species, and first-order reaction. D has units m²/s; ks has units m/s.",
        "explanation": "Diffusion limits the rate here. Speeding up an already fast reaction has little effect."
      },
      {
        "id": "ht-m16-error",
        "prompt": "A classmate writes D in mol²/s and combines it with a film thickness in metres. What should we correct first?",
        "options": [
          {
            "id": "valid",
            "label": "Check the source and use diffusivity units of $\\mathrm{m^2/s}$ before calculating.",
            "feedback": "Diffusivity dimensions follow from flux divided by concentration gradient."
          },
          {
            "id": "numbers",
            "label": "Keep $\\mathrm{mol^2/s}$ because the final flux contains mol.",
            "feedback": "In $N_A^{\\prime\\prime}=-D_{AB}\\,dC_A/dx$, the mol unit already comes from concentration."
          },
          {
            "id": "round",
            "label": "Convert film thickness to mol to match the printed diffusivity units.",
            "feedback": "Thickness is length and cannot be converted to amount of substance."
          }
        ],
        "explanation": "Molar flux has units $\\mathrm{mol/(m^2s)}$ and concentration gradient has units $\\mathrm{mol/m^4}$, so $D_{AB}$ has units $\\mathrm{m^2/s}$. Then both $\\delta/D_{AB}$ and $1/k_s$ have units $\\mathrm{s/m}$. Record any correction to source units.",
        "hint": "Divide molar-flux units by concentration-gradient units."
      }
    ],
    "guidedTasks": [
      {
        "id": "ht-m16-guided",
        "title": "Check a classmate’s step",
        "prompt": "Find the first invalid decision, then explain its correction.",
        "workSample": "A classmate writes D in mol²/s and combines it with a film thickness in metres.",
        "question": {
          "prompt": "A classmate writes D in mol²/s and combines it with a film thickness in metres. What should we correct first?",
          "options": [
            {
              "id": "valid",
              "label": "Check the source and use diffusivity units of $\\mathrm{m^2/s}$ before calculating.",
              "feedback": "Diffusivity dimensions follow from flux divided by concentration gradient."
            },
            {
              "id": "numbers",
              "label": "Keep $\\mathrm{mol^2/s}$ because the final flux contains mol.",
              "feedback": "In $N_A^{\\prime\\prime}=-D_{AB}\\,dC_A/dx$, the mol unit already comes from concentration."
            },
            {
              "id": "round",
              "label": "Convert film thickness to mol to match the printed diffusivity units.",
              "feedback": "Thickness is length and cannot be converted to amount of substance."
            }
          ],
          "explanation": "Molar flux has units $\\mathrm{mol/(m^2s)}$ and concentration gradient has units $\\mathrm{mol/m^4}$, so $D_{AB}$ has units $\\mathrm{m^2/s}$. Then both $\\delta/D_{AB}$ and $1/k_s$ have units $\\mathrm{s/m}$. Record any correction to source units.",
          "hint": "Divide molar-flux units by concentration-gradient units."
        }
      }
    ],
    "essayTasks": [
      {
        "id": "ht-m16-essay",
        "title": "Explain the approach without recalculating",
        "prompt": "Gas carries a species to a reacting surface. Which process limits the rate: diffusion or reaction? Organize your response as KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, and ANALYSIS. Draw a labeled schematic and explain the most error-prone decision.",
        "sections": [
          "KNOWN",
          "FIND",
          "SCHEMATIC",
          "GIVEN DATA",
          "ENGINEERING MODELS",
          "ANALYSIS"
        ],
        "hints": [
          "Start with the known and requested quantities.",
          "The series-resistance form assumes steady 1D diffusion, constant D, a stationary film, dilute species, and first-order reaction. D has units m²/s; ks has units m/s.",
          "Write the balance, choose the constitutive relation or correlation, then check the result."
        ],
        "rubric": [
          {
            "id": "model",
            "label": "Model and boundaries",
            "fullCredit": "The series-resistance form assumes steady 1D diffusion, constant D, a stationary film, dilute species, and first-order reaction. D has units m²/s; ks has units m/s."
          },
          {
            "id": "reasoning",
            "label": "Reasoning",
            "fullCredit": "For a semi-infinite body with fixed surface content, $(w-w_s)/(w_i-w_s)=\\operatorname{erf}[x/(2\\sqrt{D_{AB}t})]$. Use the same content basis for every w. A volume reaction adds a term to the diffusion equation. A surface reaction enters as a boundary condition."
          },
          {
            "id": "check",
            "label": "Result check",
            "fullCredit": "I distinguish volume reaction, surface reaction, and concentration basis."
          }
        ],
        "verifiedOutline": "**KNOWN.** Gas carries a species to a reacting surface. Which process limits the rate: diffusion or reaction?\n\n**FIND.** I distinguish volume reaction, surface reaction, and concentration basis.\n\n**SCHEMATIC.** Use the lesson’s concept schematic, then label boundaries and transfer directions.\n\n**GIVEN DATA.** Use only the case data. Identify any additional data still needed.\n\n**ENGINEERING MODELS.** The series-resistance form assumes steady 1D diffusion, constant D, a stationary film, dilute species, and first-order reaction. D has units m²/s; ks has units m/s.\n\n**ANALYSIS.** For a semi-infinite body with fixed surface content, $(w-w_s)/(w_i-w_s)=\\operatorname{erf}[x/(2\\sqrt{D_{AB}t})]$. Use the same content basis for every w. A volume reaction adds a term to the diffusion equation. A surface reaction enters as a boundary condition.\n\nIf $D=2\\times10^{-5}\\,\\mathrm{m^2/s}$, $\\delta=0.002\\,\\mathrm m$, $k_s=0.02\\,\\mathrm{m/s}$, and $C_b=1\\,\\mathrm{mol/m^3}$, total resistance is 150 s/m. Then $N_A^{\\prime\\prime}=0.00667\\,\\mathrm{mol/(m^2s)}$ and $C_s=N_A^{\\prime\\prime}/k_s=0.333\\,\\mathrm{mol/m^3}$.\n\n[MS3103_PindahPanasMassa-16-2024.pdf](https://drive.google.com/file/d/1q9OIO0q-zSUeLsOAJS93Dwly-Q0Utgue/view)"
      }
    ]
  }
};

export const topicLabels = [
  {
    "id": "ht-m01",
    "title": "Mekanisme panas dan neraca energi",
    "en": "Heat transfer modes and energy balances",
    "code": "M1"
  },
  {
    "id": "ht-m02",
    "title": "Persamaan konduksi dan syarat batas",
    "en": "The conduction equation and boundary conditions",
    "code": "M2"
  },
  {
    "id": "ht-m03",
    "title": "Konduksi tunak dan tahanan panas",
    "en": "Steady conduction and thermal resistance",
    "code": "M3"
  },
  {
    "id": "ht-m04",
    "title": "Insulasi kritis dan sirip",
    "en": "Critical insulation and fins",
    "code": "M4"
  },
  {
    "id": "ht-m05",
    "title": "Konduksi dua dimensi",
    "en": "Two-dimensional conduction",
    "code": "M5"
  },
  {
    "id": "ht-m06",
    "title": "Konduksi tak tunak dan bilangan Biot",
    "en": "Transient conduction and the Biot number",
    "code": "M6"
  },
  {
    "id": "ht-m07",
    "title": "Tak tunak banyak arah dan benda semi-tak hingga",
    "en": "Multidimensional transients and semi-infinite solids",
    "code": "M7"
  },
  {
    "id": "ht-m08",
    "title": "Dasar konveksi dan lapisan batas",
    "en": "Convection basics and boundary layers",
    "code": "M8"
  },
  {
    "id": "ht-m09",
    "title": "Konveksi paksa di luar benda",
    "en": "External forced convection",
    "code": "M9"
  },
  {
    "id": "ht-m10",
    "title": "Konveksi di pipa dan anulus",
    "en": "Convection in pipes and annuli",
    "code": "M10"
  },
  {
    "id": "ht-m11",
    "title": "Konveksi bebas dan pemilihan korelasi",
    "en": "Natural convection and correlation choice",
    "code": "M11"
  },
  {
    "id": "ht-m12",
    "title": "Pendidihan dan kondensasi",
    "en": "Boiling and condensation",
    "code": "M12"
  },
  {
    "id": "ht-m13",
    "title": "Penukar kalor: LMTD dan efektivitas",
    "en": "Heat exchangers: LMTD and effectiveness",
    "code": "M13"
  },
  {
    "id": "ht-m14",
    "title": "Radiasi permukaan dan pita panjang gelombang",
    "en": "Surface radiation and wavelength bands",
    "code": "M14"
  },
  {
    "id": "ht-m15",
    "title": "Pertukaran radiasi dan faktor pandang",
    "en": "Radiation exchange and view factors",
    "code": "M15"
  },
  {
    "id": "ht-m16",
    "title": "Difusi massa dan reaksi permukaan",
    "en": "Mass diffusion and surface reaction",
    "code": "M16"
  }
];
