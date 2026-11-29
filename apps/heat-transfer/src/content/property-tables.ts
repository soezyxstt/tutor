import type { CourseConfig, LessonItem, LessonTranslation, ReferenceTable, ReferenceTableUse, TextTranslation } from '@tutor/core';

// Source transcription audit and scope: docs/heat-transfer-reference-tables.md.
// Cell strings preserve source precision. Translations change labels, never values.
type TableDefinition = { table: ReferenceTable; english: TextTranslation<ReferenceTable> };
const tableDefinitions: TableDefinition[] = [
{
  "table": {
    "id": "ht-air-atmospheric",
    "title": "Udara pada tekanan atmosfer · A.4",
    "description": "35 baris udara, 100–3000 K. Nilai dan skala satuan mengikuti buku.",
    "presentation": "sheet",
    "provenance": "source-excerpt",
    "columns": [
      {
        "id": "temperature",
        "label": "$T$",
        "unit": "$\\mathrm K$"
      },
      {
        "id": "density",
        "label": "$\\rho$",
        "unit": "$\\mathrm{kg/m^3}$"
      },
      {
        "id": "cp",
        "label": "$c_p$",
        "unit": "$\\mathrm{kJ/(kg\\,K)}$"
      },
      {
        "id": "mu",
        "label": "$\\mu$",
        "unit": "$10^{-7}\\,\\mathrm{Pa\\,s}$"
      },
      {
        "id": "nu",
        "label": "$\\nu$",
        "unit": "$10^{-6}\\,\\mathrm{m^2/s}$"
      },
      {
        "id": "conductivity",
        "label": "$k$",
        "unit": "$10^{-3}\\,\\mathrm{W/(m\\,K)}$"
      },
      {
        "id": "alpha",
        "label": "$\\alpha$",
        "unit": "$10^{-6}\\,\\mathrm{m^2/s}$"
      },
      {
        "id": "pr",
        "label": "$Pr$",
        "unit": "—"
      }
    ],
    "rows": [
      {"id": "t100", "values": {"temperature": "100", "density": "3.5562", "cp": "1.032", "mu": "71.1", "nu": "2.00", "conductivity": "9.34", "alpha": "2.54", "pr": "0.786"}},
      {"id": "t150", "values": {"temperature": "150", "density": "2.3364", "cp": "1.012", "mu": "103.4", "nu": "4.426", "conductivity": "13.8", "alpha": "5.84", "pr": "0.758"}},
      {"id": "t200", "values": {"temperature": "200", "density": "1.7458", "cp": "1.007", "mu": "132.5", "nu": "7.590", "conductivity": "18.1", "alpha": "10.3", "pr": "0.737"}},
      {"id": "t250", "values": {"temperature": "250", "density": "1.3947", "cp": "1.006", "mu": "159.6", "nu": "11.44", "conductivity": "22.3", "alpha": "15.9", "pr": "0.720"}},
      {"id": "t300", "values": {"temperature": "300", "density": "1.1614", "cp": "1.007", "mu": "184.6", "nu": "15.89", "conductivity": "26.3", "alpha": "22.5", "pr": "0.707"}},
      {"id": "t350", "values": {"temperature": "350", "density": "0.9950", "cp": "1.009", "mu": "208.2", "nu": "20.92", "conductivity": "30.0", "alpha": "29.9", "pr": "0.700"}},
      {"id": "t400", "values": {"temperature": "400", "density": "0.8711", "cp": "1.014", "mu": "230.1", "nu": "26.41", "conductivity": "33.8", "alpha": "38.3", "pr": "0.690"}},
      {"id": "t450", "values": {"temperature": "450", "density": "0.7740", "cp": "1.021", "mu": "250.7", "nu": "32.39", "conductivity": "37.3", "alpha": "47.2", "pr": "0.686"}},
      {"id": "t500", "values": {"temperature": "500", "density": "0.6964", "cp": "1.030", "mu": "270.1", "nu": "38.79", "conductivity": "40.7", "alpha": "56.7", "pr": "0.684"}},
      {"id": "t550", "values": {"temperature": "550", "density": "0.6329", "cp": "1.040", "mu": "288.4", "nu": "45.57", "conductivity": "43.9", "alpha": "66.7", "pr": "0.683"}},
      {"id": "t600", "values": {"temperature": "600", "density": "0.5804", "cp": "1.051", "mu": "305.8", "nu": "52.69", "conductivity": "46.9", "alpha": "76.9", "pr": "0.685"}},
      {"id": "t650", "values": {"temperature": "650", "density": "0.5356", "cp": "1.063", "mu": "322.5", "nu": "60.21", "conductivity": "49.7", "alpha": "87.3", "pr": "0.690"}},
      {"id": "t700", "values": {"temperature": "700", "density": "0.4975", "cp": "1.075", "mu": "338.8", "nu": "68.10", "conductivity": "52.4", "alpha": "98.0", "pr": "0.695"}},
      {"id": "t750", "values": {"temperature": "750", "density": "0.4643", "cp": "1.087", "mu": "354.6", "nu": "76.37", "conductivity": "54.9", "alpha": "109", "pr": "0.702"}},
      {"id": "t800", "values": {"temperature": "800", "density": "0.4354", "cp": "1.099", "mu": "369.8", "nu": "84.93", "conductivity": "57.3", "alpha": "120", "pr": "0.709"}},
      {"id": "t850", "values": {"temperature": "850", "density": "0.4097", "cp": "1.110", "mu": "384.3", "nu": "93.80", "conductivity": "59.6", "alpha": "131", "pr": "0.716"}},
      {"id": "t900", "values": {"temperature": "900", "density": "0.3868", "cp": "1.121", "mu": "398.1", "nu": "102.9", "conductivity": "62.0", "alpha": "143", "pr": "0.720"}},
      {"id": "t950", "values": {"temperature": "950", "density": "0.3666", "cp": "1.131", "mu": "411.3", "nu": "112.2", "conductivity": "64.3", "alpha": "155", "pr": "0.723"}},
      {"id": "t1000", "values": {"temperature": "1000", "density": "0.3482", "cp": "1.141", "mu": "424.4", "nu": "121.9", "conductivity": "66.7", "alpha": "168", "pr": "0.726"}},
      {"id": "t1100", "values": {"temperature": "1100", "density": "0.3166", "cp": "1.159", "mu": "449.0", "nu": "141.8", "conductivity": "71.5", "alpha": "195", "pr": "0.728"}},
      {"id": "t1200", "values": {"temperature": "1200", "density": "0.2902", "cp": "1.175", "mu": "473.0", "nu": "162.9", "conductivity": "76.3", "alpha": "224", "pr": "0.728"}},
      {"id": "t1300", "values": {"temperature": "1300", "density": "0.2679", "cp": "1.189", "mu": "496.0", "nu": "185.1", "conductivity": "82", "alpha": "257", "pr": "0.719"}},
      {"id": "t1400", "values": {"temperature": "1400", "density": "0.2488", "cp": "1.207", "mu": "530", "nu": "213", "conductivity": "91", "alpha": "303", "pr": "0.703"}},
      {"id": "t1500", "values": {"temperature": "1500", "density": "0.2322", "cp": "1.230", "mu": "557", "nu": "240", "conductivity": "100", "alpha": "350", "pr": "0.685"}},
      {"id": "t1600", "values": {"temperature": "1600", "density": "0.2177", "cp": "1.248", "mu": "584", "nu": "268", "conductivity": "106", "alpha": "390", "pr": "0.688"}},
      {"id": "t1700", "values": {"temperature": "1700", "density": "0.2049", "cp": "1.267", "mu": "611", "nu": "298", "conductivity": "113", "alpha": "435", "pr": "0.685"}},
      {"id": "t1800", "values": {"temperature": "1800", "density": "0.1935", "cp": "1.286", "mu": "637", "nu": "329", "conductivity": "120", "alpha": "482", "pr": "0.683"}},
      {"id": "t1900", "values": {"temperature": "1900", "density": "0.1833", "cp": "1.307", "mu": "663", "nu": "362", "conductivity": "128", "alpha": "534", "pr": "0.677"}},
      {"id": "t2000", "values": {"temperature": "2000", "density": "0.1741", "cp": "1.337", "mu": "689", "nu": "396", "conductivity": "137", "alpha": "589", "pr": "0.672"}},
      {"id": "t2100", "values": {"temperature": "2100", "density": "0.1658", "cp": "1.372", "mu": "715", "nu": "431", "conductivity": "147", "alpha": "646", "pr": "0.667"}},
      {"id": "t2200", "values": {"temperature": "2200", "density": "0.1582", "cp": "1.417", "mu": "740", "nu": "468", "conductivity": "160", "alpha": "714", "pr": "0.655"}},
      {"id": "t2300", "values": {"temperature": "2300", "density": "0.1513", "cp": "1.478", "mu": "766", "nu": "506", "conductivity": "175", "alpha": "783", "pr": "0.647"}},
      {"id": "t2400", "values": {"temperature": "2400", "density": "0.1448", "cp": "1.558", "mu": "792", "nu": "547", "conductivity": "196", "alpha": "869", "pr": "0.630"}},
      {"id": "t2500", "values": {"temperature": "2500", "density": "0.1389", "cp": "1.665", "mu": "818", "nu": "589", "conductivity": "222", "alpha": "960", "pr": "0.613"}},
      {"id": "t3000", "values": {"temperature": "3000", "density": "0.1135", "cp": "2.726", "mu": "955", "nu": "841", "conductivity": "486", "alpha": "1570", "pr": "0.536"}}
    ],
    "sources": [
      {
        "label": "Incropera dkk. · Fundamentals of Heat and Mass Transfer, edisi 7",
        "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
        "note": "Tabel A.4, bagian Air, halaman cetak 995.",
        "pages": [
          1021
        ]
      }
    ],
    "examAvailable": true,
    "notes": [
      "Kalikan angka sel dengan skala pada satuannya. Contoh: $\\mu=184.6\\times10^{-7}\\,\\mathrm{Pa\\,s}$ pada 300 K.",
      "Pilih suhu acuan sesuai korelasi. Data yang diberikan soal tetap menjadi masukan soal meski berbeda dari tabel ini."
    ]
  },
  "english": {
    "title": "Air at atmospheric pressure · A.4",
    "description": "35 air rows, 100–3000 K. Values and unit scales follow the book.",
    "columns": [
      {
        "id": "temperature",
        "label": "$T$"
      },
      {
        "id": "density",
        "label": "$\\rho$"
      },
      {
        "id": "cp",
        "label": "$c_p$"
      },
      {
        "id": "mu",
        "label": "$\\mu$"
      },
      {
        "id": "nu",
        "label": "$\\nu$"
      },
      {
        "id": "conductivity",
        "label": "$k$"
      },
      {
        "id": "alpha",
        "label": "$\\alpha$"
      },
      {
        "id": "pr",
        "label": "$Pr$"
      }
    ],
    "sources": [
      {
        "label": "Incropera et al. · Fundamentals of Heat and Mass Transfer, 7th edition",
        "note": "Table A.4, Air block, printed page 995."
      }
    ],
    "notes": [
      "Multiply each cell by its unit scale. For example, $\\mu=184.6\\times10^{-7}\\,\\mathrm{Pa\\,s}$ at 300 K.",
      "Choose the property temperature required by the correlation. Retain supplied problem data even when they differ from this table."
    ]
  }
},
{
  "table": {
    "id": "ht-engine-oil",
    "title": "Minyak mesin baru · A.5",
    "description": "17 baris, 273–430 K. Data ini khusus minyak pada tabel; komposisi minyak lain dapat berbeda.",
    "presentation": "sheet",
    "provenance": "source-excerpt",
    "columns": [
      {
        "id": "temperature",
        "label": "$T$",
        "unit": "$\\mathrm K$"
      },
      {
        "id": "density",
        "label": "$\\rho$",
        "unit": "$\\mathrm{kg/m^3}$"
      },
      {
        "id": "cp",
        "label": "$c_p$",
        "unit": "$\\mathrm{kJ/(kg\\,K)}$"
      },
      {
        "id": "mu",
        "label": "$\\mu$",
        "unit": "$10^{-2}\\,\\mathrm{Pa\\,s}$"
      },
      {
        "id": "nu",
        "label": "$\\nu$",
        "unit": "$10^{-6}\\,\\mathrm{m^2/s}$"
      },
      {
        "id": "conductivity",
        "label": "$k$",
        "unit": "$10^{-3}\\,\\mathrm{W/(m\\,K)}$"
      },
      {
        "id": "alpha",
        "label": "$\\alpha$",
        "unit": "$10^{-7}\\,\\mathrm{m^2/s}$"
      },
      {
        "id": "pr",
        "label": "$Pr$",
        "unit": "—"
      },
      {
        "id": "beta",
        "label": "$\\beta$",
        "unit": "$10^{-3}\\,\\mathrm{K^{-1}}$"
      }
    ],
    "rows": [
      {"id": "t273", "values": {"temperature": "273", "density": "899.1", "cp": "1.796", "mu": "385", "nu": "4280", "conductivity": "147", "alpha": "0.910", "pr": "47,000", "beta": "0.70"}},
      {"id": "t280", "values": {"temperature": "280", "density": "895.3", "cp": "1.827", "mu": "217", "nu": "2430", "conductivity": "144", "alpha": "0.880", "pr": "27,500", "beta": "0.70"}},
      {"id": "t290", "values": {"temperature": "290", "density": "890.0", "cp": "1.868", "mu": "99.9", "nu": "1120", "conductivity": "145", "alpha": "0.872", "pr": "12,900", "beta": "0.70"}},
      {"id": "t300", "values": {"temperature": "300", "density": "884.1", "cp": "1.909", "mu": "48.6", "nu": "550", "conductivity": "145", "alpha": "0.859", "pr": "6400", "beta": "0.70"}},
      {"id": "t310", "values": {"temperature": "310", "density": "877.9", "cp": "1.951", "mu": "25.3", "nu": "288", "conductivity": "145", "alpha": "0.847", "pr": "3400", "beta": "0.70"}},
      {"id": "t320", "values": {"temperature": "320", "density": "871.8", "cp": "1.993", "mu": "14.1", "nu": "161", "conductivity": "143", "alpha": "0.823", "pr": "1965", "beta": "0.70"}},
      {"id": "t330", "values": {"temperature": "330", "density": "865.8", "cp": "2.035", "mu": "8.36", "nu": "96.6", "conductivity": "141", "alpha": "0.800", "pr": "1205", "beta": "0.70"}},
      {"id": "t340", "values": {"temperature": "340", "density": "859.9", "cp": "2.076", "mu": "5.31", "nu": "61.7", "conductivity": "139", "alpha": "0.779", "pr": "793", "beta": "0.70"}},
      {"id": "t350", "values": {"temperature": "350", "density": "853.9", "cp": "2.118", "mu": "3.56", "nu": "41.7", "conductivity": "138", "alpha": "0.763", "pr": "546", "beta": "0.70"}},
      {"id": "t360", "values": {"temperature": "360", "density": "847.8", "cp": "2.161", "mu": "2.52", "nu": "29.7", "conductivity": "138", "alpha": "0.753", "pr": "395", "beta": "0.70"}},
      {"id": "t370", "values": {"temperature": "370", "density": "841.8", "cp": "2.206", "mu": "1.86", "nu": "22.0", "conductivity": "137", "alpha": "0.738", "pr": "300", "beta": "0.70"}},
      {"id": "t380", "values": {"temperature": "380", "density": "836.0", "cp": "2.250", "mu": "1.41", "nu": "16.9", "conductivity": "136", "alpha": "0.723", "pr": "233", "beta": "0.70"}},
      {"id": "t390", "values": {"temperature": "390", "density": "830.6", "cp": "2.294", "mu": "1.10", "nu": "13.3", "conductivity": "135", "alpha": "0.709", "pr": "187", "beta": "0.70"}},
      {"id": "t400", "values": {"temperature": "400", "density": "825.1", "cp": "2.337", "mu": "0.874", "nu": "10.6", "conductivity": "134", "alpha": "0.695", "pr": "152", "beta": "0.70"}},
      {"id": "t410", "values": {"temperature": "410", "density": "818.9", "cp": "2.381", "mu": "0.698", "nu": "8.52", "conductivity": "133", "alpha": "0.682", "pr": "125", "beta": "0.70"}},
      {"id": "t420", "values": {"temperature": "420", "density": "812.1", "cp": "2.427", "mu": "0.564", "nu": "6.94", "conductivity": "133", "alpha": "0.675", "pr": "103", "beta": "0.70"}},
      {"id": "t430", "values": {"temperature": "430", "density": "806.5", "cp": "2.471", "mu": "0.470", "nu": "5.83", "conductivity": "132", "alpha": "0.662", "pr": "88", "beta": "0.70"}}
    ],
    "sources": [
      {
        "label": "Incropera dkk. · Fundamentals of Heat and Mass Transfer, edisi 7",
        "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
        "note": "Tabel A.5, bagian Engine Oil (Unused), halaman cetak 1000.",
        "pages": [
          1026
        ]
      }
    ],
    "examAvailable": true,
    "notes": [
      "Pada 330 K, buku mencetak $Pr=1205$. Soal UP-2 2024 memberi $Pr=1200$; pembahasannya mempertahankan nilai soal.",
      "Viskositas memakai skala $10^{-2}\\,\\mathrm{Pa\\,s}$, sedangkan konduktivitas memakai $10^{-3}\\,\\mathrm{W/(m\\,K)}$."
    ]
  },
  "english": {
    "title": "Unused engine oil · A.5",
    "description": "17 rows, 273–430 K. These data describe the tabulated oil; other oil compositions can differ.",
    "columns": [
      {
        "id": "temperature",
        "label": "$T$"
      },
      {
        "id": "density",
        "label": "$\\rho$"
      },
      {
        "id": "cp",
        "label": "$c_p$"
      },
      {
        "id": "mu",
        "label": "$\\mu$"
      },
      {
        "id": "nu",
        "label": "$\\nu$"
      },
      {
        "id": "conductivity",
        "label": "$k$"
      },
      {
        "id": "alpha",
        "label": "$\\alpha$"
      },
      {
        "id": "pr",
        "label": "$Pr$"
      },
      {
        "id": "beta",
        "label": "$\\beta$"
      }
    ],
    "sources": [
      {
        "label": "Incropera et al. · Fundamentals of Heat and Mass Transfer, 7th edition",
        "note": "Table A.5, Engine Oil (Unused) block, printed page 1000."
      }
    ],
    "notes": [
      "At 330 K the book prints $Pr=1205$. UP-2 2024 supplies $Pr=1200$; its solution retains the supplied value.",
      "Viscosity uses $10^{-2}\\,\\mathrm{Pa\\,s}$; conductivity uses $10^{-3}\\,\\mathrm{W/(m\\,K)}$."
    ]
  }
},
{
  "table": {
    "id": "ht-water-saturated",
    "title": "Air jenuh · A.6, 273.15–420 K",
    "description": "29 baris lengkap dari halaman pertama A.6. Indeks f berarti cair jenuh; g berarti uap jenuh.",
    "presentation": "sheet",
    "provenance": "source-excerpt",
    "columns": [
      {
        "id": "temperature",
        "label": "$T$",
        "unit": "$\\mathrm K$"
      },
      {
        "id": "pressure",
        "label": "$p$",
        "unit": "$\\mathrm{bar}$"
      },
      {
        "id": "v-liquid",
        "label": "$v_f$",
        "unit": "$10^{-3}\\,\\mathrm{m^3/kg}$"
      },
      {
        "id": "v-vapor",
        "label": "$v_g$",
        "unit": "$\\mathrm{m^3/kg}$"
      },
      {
        "id": "hfg",
        "label": "$h_{fg}$",
        "unit": "$\\mathrm{kJ/kg}$"
      },
      {
        "id": "cp-liquid",
        "label": "$c_{p,f}$",
        "unit": "$\\mathrm{kJ/(kg\\,K)}$"
      },
      {
        "id": "cp-vapor",
        "label": "$c_{p,g}$",
        "unit": "$\\mathrm{kJ/(kg\\,K)}$"
      },
      {
        "id": "mu-liquid",
        "label": "$\\mu_f$",
        "unit": "$10^{-6}\\,\\mathrm{Pa\\,s}$"
      },
      {
        "id": "mu-vapor",
        "label": "$\\mu_g$",
        "unit": "$10^{-6}\\,\\mathrm{Pa\\,s}$"
      },
      {
        "id": "k-liquid",
        "label": "$k_f$",
        "unit": "$10^{-3}\\,\\mathrm{W/(m\\,K)}$"
      },
      {
        "id": "k-vapor",
        "label": "$k_g$",
        "unit": "$10^{-3}\\,\\mathrm{W/(m\\,K)}$"
      },
      {
        "id": "pr-liquid",
        "label": "$Pr_f$",
        "unit": "—"
      },
      {
        "id": "pr-vapor",
        "label": "$Pr_g$",
        "unit": "—"
      },
      {
        "id": "surface-tension",
        "label": "$\\sigma_f$",
        "unit": "$10^{-3}\\,\\mathrm{N/m}$"
      },
      {
        "id": "beta-liquid",
        "label": "$\\beta_f$",
        "unit": "$10^{-6}\\,\\mathrm{K^{-1}}$"
      }
    ],
    "rows": [
      {"id": "t273-15", "values": {"temperature": "273.15", "pressure": "0.00611", "v-liquid": "1.000", "v-vapor": "206.3", "hfg": "2502", "cp-liquid": "4.217", "cp-vapor": "1.854", "mu-liquid": "1750", "mu-vapor": "8.02", "k-liquid": "569", "k-vapor": "18.2", "pr-liquid": "12.99", "pr-vapor": "0.815", "surface-tension": "75.5", "beta-liquid": "−68.05"}},
      {"id": "t275", "values": {"temperature": "275", "pressure": "0.00697", "v-liquid": "1.000", "v-vapor": "181.7", "hfg": "2497", "cp-liquid": "4.211", "cp-vapor": "1.855", "mu-liquid": "1652", "mu-vapor": "8.09", "k-liquid": "574", "k-vapor": "18.3", "pr-liquid": "12.22", "pr-vapor": "0.817", "surface-tension": "75.3", "beta-liquid": "−32.74"}},
      {"id": "t280", "values": {"temperature": "280", "pressure": "0.00990", "v-liquid": "1.000", "v-vapor": "130.4", "hfg": "2485", "cp-liquid": "4.198", "cp-vapor": "1.858", "mu-liquid": "1422", "mu-vapor": "8.29", "k-liquid": "582", "k-vapor": "18.6", "pr-liquid": "10.26", "pr-vapor": "0.825", "surface-tension": "74.8", "beta-liquid": "46.04"}},
      {"id": "t285", "values": {"temperature": "285", "pressure": "0.01387", "v-liquid": "1.000", "v-vapor": "99.4", "hfg": "2473", "cp-liquid": "4.189", "cp-vapor": "1.861", "mu-liquid": "1225", "mu-vapor": "8.49", "k-liquid": "590", "k-vapor": "18.9", "pr-liquid": "8.81", "pr-vapor": "0.833", "surface-tension": "74.3", "beta-liquid": "114.1"}},
      {"id": "t290", "values": {"temperature": "290", "pressure": "0.01917", "v-liquid": "1.001", "v-vapor": "69.7", "hfg": "2461", "cp-liquid": "4.184", "cp-vapor": "1.864", "mu-liquid": "1080", "mu-vapor": "8.69", "k-liquid": "598", "k-vapor": "19.3", "pr-liquid": "7.56", "pr-vapor": "0.841", "surface-tension": "73.7", "beta-liquid": "174.0"}},
      {"id": "t295", "values": {"temperature": "295", "pressure": "0.02617", "v-liquid": "1.002", "v-vapor": "51.94", "hfg": "2449", "cp-liquid": "4.181", "cp-vapor": "1.868", "mu-liquid": "959", "mu-vapor": "8.89", "k-liquid": "606", "k-vapor": "19.5", "pr-liquid": "6.62", "pr-vapor": "0.849", "surface-tension": "72.7", "beta-liquid": "227.5"}},
      {"id": "t300", "values": {"temperature": "300", "pressure": "0.03531", "v-liquid": "1.003", "v-vapor": "39.13", "hfg": "2438", "cp-liquid": "4.179", "cp-vapor": "1.872", "mu-liquid": "855", "mu-vapor": "9.09", "k-liquid": "613", "k-vapor": "19.6", "pr-liquid": "5.83", "pr-vapor": "0.857", "surface-tension": "71.7", "beta-liquid": "276.1"}},
      {"id": "t305", "values": {"temperature": "305", "pressure": "0.04712", "v-liquid": "1.005", "v-vapor": "29.74", "hfg": "2426", "cp-liquid": "4.178", "cp-vapor": "1.877", "mu-liquid": "769", "mu-vapor": "9.29", "k-liquid": "620", "k-vapor": "20.1", "pr-liquid": "5.20", "pr-vapor": "0.865", "surface-tension": "70.9", "beta-liquid": "320.6"}},
      {"id": "t310", "values": {"temperature": "310", "pressure": "0.06221", "v-liquid": "1.007", "v-vapor": "22.93", "hfg": "2414", "cp-liquid": "4.178", "cp-vapor": "1.882", "mu-liquid": "695", "mu-vapor": "9.49", "k-liquid": "628", "k-vapor": "20.4", "pr-liquid": "4.62", "pr-vapor": "0.873", "surface-tension": "70.0", "beta-liquid": "361.9"}},
      {"id": "t315", "values": {"temperature": "315", "pressure": "0.08132", "v-liquid": "1.009", "v-vapor": "17.82", "hfg": "2402", "cp-liquid": "4.179", "cp-vapor": "1.888", "mu-liquid": "631", "mu-vapor": "9.69", "k-liquid": "634", "k-vapor": "20.7", "pr-liquid": "4.16", "pr-vapor": "0.883", "surface-tension": "69.2", "beta-liquid": "400.4"}},
      {"id": "t320", "values": {"temperature": "320", "pressure": "0.1053", "v-liquid": "1.011", "v-vapor": "13.98", "hfg": "2390", "cp-liquid": "4.180", "cp-vapor": "1.895", "mu-liquid": "577", "mu-vapor": "9.89", "k-liquid": "640", "k-vapor": "21.0", "pr-liquid": "3.77", "pr-vapor": "0.894", "surface-tension": "68.3", "beta-liquid": "436.7"}},
      {"id": "t325", "values": {"temperature": "325", "pressure": "0.1351", "v-liquid": "1.013", "v-vapor": "11.06", "hfg": "2378", "cp-liquid": "4.182", "cp-vapor": "1.903", "mu-liquid": "528", "mu-vapor": "10.09", "k-liquid": "645", "k-vapor": "21.3", "pr-liquid": "3.42", "pr-vapor": "0.901", "surface-tension": "67.5", "beta-liquid": "471.2"}},
      {"id": "t330", "values": {"temperature": "330", "pressure": "0.1719", "v-liquid": "1.016", "v-vapor": "8.82", "hfg": "2366", "cp-liquid": "4.184", "cp-vapor": "1.911", "mu-liquid": "489", "mu-vapor": "10.29", "k-liquid": "650", "k-vapor": "21.7", "pr-liquid": "3.15", "pr-vapor": "0.908", "surface-tension": "66.6", "beta-liquid": "504.0"}},
      {"id": "t335", "values": {"temperature": "335", "pressure": "0.2167", "v-liquid": "1.018", "v-vapor": "7.09", "hfg": "2354", "cp-liquid": "4.186", "cp-vapor": "1.920", "mu-liquid": "453", "mu-vapor": "10.49", "k-liquid": "656", "k-vapor": "22.0", "pr-liquid": "2.88", "pr-vapor": "0.916", "surface-tension": "65.8", "beta-liquid": "535.5"}},
      {"id": "t340", "values": {"temperature": "340", "pressure": "0.2713", "v-liquid": "1.021", "v-vapor": "5.74", "hfg": "2342", "cp-liquid": "4.188", "cp-vapor": "1.930", "mu-liquid": "420", "mu-vapor": "10.69", "k-liquid": "660", "k-vapor": "22.3", "pr-liquid": "2.66", "pr-vapor": "0.925", "surface-tension": "64.9", "beta-liquid": "566.0"}},
      {"id": "t345", "values": {"temperature": "345", "pressure": "0.3372", "v-liquid": "1.024", "v-vapor": "4.683", "hfg": "2329", "cp-liquid": "4.191", "cp-vapor": "1.941", "mu-liquid": "389", "mu-vapor": "10.89", "k-liquid": "664", "k-vapor": "22.6", "pr-liquid": "2.45", "pr-vapor": "0.933", "surface-tension": "64.1", "beta-liquid": "595.4"}},
      {"id": "t350", "values": {"temperature": "350", "pressure": "0.4163", "v-liquid": "1.027", "v-vapor": "3.846", "hfg": "2317", "cp-liquid": "4.195", "cp-vapor": "1.954", "mu-liquid": "365", "mu-vapor": "11.09", "k-liquid": "668", "k-vapor": "23.0", "pr-liquid": "2.29", "pr-vapor": "0.942", "surface-tension": "63.2", "beta-liquid": "624.2"}},
      {"id": "t355", "values": {"temperature": "355", "pressure": "0.5100", "v-liquid": "1.030", "v-vapor": "3.180", "hfg": "2304", "cp-liquid": "4.199", "cp-vapor": "1.968", "mu-liquid": "343", "mu-vapor": "11.29", "k-liquid": "671", "k-vapor": "23.3", "pr-liquid": "2.14", "pr-vapor": "0.951", "surface-tension": "62.3", "beta-liquid": "652.3"}},
      {"id": "t360", "values": {"temperature": "360", "pressure": "0.6209", "v-liquid": "1.034", "v-vapor": "2.645", "hfg": "2291", "cp-liquid": "4.203", "cp-vapor": "1.983", "mu-liquid": "324", "mu-vapor": "11.49", "k-liquid": "674", "k-vapor": "23.7", "pr-liquid": "2.02", "pr-vapor": "0.960", "surface-tension": "61.4", "beta-liquid": "697.9"}},
      {"id": "t365", "values": {"temperature": "365", "pressure": "0.7514", "v-liquid": "1.038", "v-vapor": "2.212", "hfg": "2278", "cp-liquid": "4.209", "cp-vapor": "1.999", "mu-liquid": "306", "mu-vapor": "11.69", "k-liquid": "677", "k-vapor": "24.1", "pr-liquid": "1.91", "pr-vapor": "0.969", "surface-tension": "60.5", "beta-liquid": "707.1"}},
      {"id": "t370", "values": {"temperature": "370", "pressure": "0.9040", "v-liquid": "1.041", "v-vapor": "1.861", "hfg": "2265", "cp-liquid": "4.214", "cp-vapor": "2.017", "mu-liquid": "289", "mu-vapor": "11.89", "k-liquid": "679", "k-vapor": "24.5", "pr-liquid": "1.80", "pr-vapor": "0.978", "surface-tension": "59.5", "beta-liquid": "728.7"}},
      {"id": "t373-15", "values": {"temperature": "373.15", "pressure": "1.0133", "v-liquid": "1.044", "v-vapor": "1.679", "hfg": "2257", "cp-liquid": "4.217", "cp-vapor": "2.029", "mu-liquid": "279", "mu-vapor": "12.02", "k-liquid": "680", "k-vapor": "24.8", "pr-liquid": "1.76", "pr-vapor": "0.984", "surface-tension": "58.9", "beta-liquid": "750.1"}},
      {"id": "t375", "values": {"temperature": "375", "pressure": "1.0815", "v-liquid": "1.045", "v-vapor": "1.574", "hfg": "2252", "cp-liquid": "4.220", "cp-vapor": "2.036", "mu-liquid": "274", "mu-vapor": "12.09", "k-liquid": "681", "k-vapor": "24.9", "pr-liquid": "1.70", "pr-vapor": "0.987", "surface-tension": "58.6", "beta-liquid": "761"}},
      {"id": "t380", "values": {"temperature": "380", "pressure": "1.2869", "v-liquid": "1.049", "v-vapor": "1.337", "hfg": "2239", "cp-liquid": "4.226", "cp-vapor": "2.057", "mu-liquid": "260", "mu-vapor": "12.29", "k-liquid": "683", "k-vapor": "25.4", "pr-liquid": "1.61", "pr-vapor": "0.999", "surface-tension": "57.6", "beta-liquid": "788"}},
      {"id": "t385", "values": {"temperature": "385", "pressure": "1.5233", "v-liquid": "1.053", "v-vapor": "1.142", "hfg": "2225", "cp-liquid": "4.232", "cp-vapor": "2.080", "mu-liquid": "248", "mu-vapor": "12.49", "k-liquid": "685", "k-vapor": "25.8", "pr-liquid": "1.53", "pr-vapor": "1.004", "surface-tension": "56.6", "beta-liquid": "814"}},
      {"id": "t390", "values": {"temperature": "390", "pressure": "1.794", "v-liquid": "1.058", "v-vapor": "0.980", "hfg": "2212", "cp-liquid": "4.239", "cp-vapor": "2.104", "mu-liquid": "237", "mu-vapor": "12.69", "k-liquid": "686", "k-vapor": "26.3", "pr-liquid": "1.47", "pr-vapor": "1.013", "surface-tension": "55.6", "beta-liquid": "841"}},
      {"id": "t400", "values": {"temperature": "400", "pressure": "2.455", "v-liquid": "1.067", "v-vapor": "0.731", "hfg": "2183", "cp-liquid": "4.256", "cp-vapor": "2.158", "mu-liquid": "217", "mu-vapor": "13.05", "k-liquid": "688", "k-vapor": "27.2", "pr-liquid": "1.34", "pr-vapor": "1.033", "surface-tension": "53.6", "beta-liquid": "896"}},
      {"id": "t410", "values": {"temperature": "410", "pressure": "3.302", "v-liquid": "1.077", "v-vapor": "0.553", "hfg": "2153", "cp-liquid": "4.278", "cp-vapor": "2.221", "mu-liquid": "200", "mu-vapor": "13.42", "k-liquid": "688", "k-vapor": "28.2", "pr-liquid": "1.24", "pr-vapor": "1.054", "surface-tension": "51.5", "beta-liquid": "952"}},
      {"id": "t420", "values": {"temperature": "420", "pressure": "4.370", "v-liquid": "1.088", "v-vapor": "0.425", "hfg": "2123", "cp-liquid": "4.302", "cp-vapor": "2.291", "mu-liquid": "185", "mu-vapor": "13.79", "k-liquid": "688", "k-vapor": "29.8", "pr-liquid": "1.16", "pr-vapor": "1.075", "surface-tension": "49.4", "beta-liquid": "1010"}}
    ],
    "sources": [
      {
        "label": "Incropera dkk. · Fundamentals of Heat and Mass Transfer, edisi 7",
        "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
        "note": "Tabel A.6, halaman cetak 1003; cuplikan 273.15–420 K.",
        "pages": [
          1029
        ]
      },
      {
        "label": "UP-2 2025 · lampiran tabel",
        "url": "https://drive.google.com/file/d/1NVVHbIPGmC-ce8lTFpwtAiYSrHFSnPrg/view",
        "note": "Lampiran UP-2 2025 menyalin baris 273.15–340 K, termasuk pengapit 330 dan 335 K.",
        "pages": [
          2
        ]
      }
    ],
    "examAvailable": true,
    "notes": [
      "Cuplikan berhenti pada 420 K. Baris suhu lebih tinggi berada pada sumber asli.",
      "$v_f$ dan $v_g$ memakai skala berbeda. Hitung massa jenis dari $\\rho=1/v$ setelah mengubah skala.",
      "$\\sigma_f$ di tabel ini adalah tegangan permukaan, bukan konstanta Stefan–Boltzmann.",
      "Untuk cairan tak jenuh, pemakaian sifat cair jenuh pada suhu yang sama merupakan pendekatan yang harus dinyatakan."
    ]
  },
  "english": {
    "title": "Saturated water · A.6, 273.15–420 K",
    "description": "29 complete rows from the first page of A.6. Subscript f denotes saturated liquid; g denotes saturated vapor.",
    "columns": [
      {
        "id": "temperature",
        "label": "$T$"
      },
      {
        "id": "pressure",
        "label": "$p$"
      },
      {
        "id": "v-liquid",
        "label": "$v_f$"
      },
      {
        "id": "v-vapor",
        "label": "$v_g$"
      },
      {
        "id": "hfg",
        "label": "$h_{fg}$"
      },
      {
        "id": "cp-liquid",
        "label": "$c_{p,f}$"
      },
      {
        "id": "cp-vapor",
        "label": "$c_{p,g}$"
      },
      {
        "id": "mu-liquid",
        "label": "$\\mu_f$"
      },
      {
        "id": "mu-vapor",
        "label": "$\\mu_g$"
      },
      {
        "id": "k-liquid",
        "label": "$k_f$"
      },
      {
        "id": "k-vapor",
        "label": "$k_g$"
      },
      {
        "id": "pr-liquid",
        "label": "$Pr_f$"
      },
      {
        "id": "pr-vapor",
        "label": "$Pr_g$"
      },
      {
        "id": "surface-tension",
        "label": "$\\sigma_f$"
      },
      {
        "id": "beta-liquid",
        "label": "$\\beta_f$"
      }
    ],
    "sources": [
      {
        "label": "Incropera et al. · Fundamentals of Heat and Mass Transfer, 7th edition",
        "note": "Table A.6, printed page 1003; 273.15–420 K excerpt."
      },
      {
        "label": "UP-2 2025 · table appendix",
        "note": "The UP-2 2025 appendix reproduces 273.15–340 K, including the 330 and 335 K bracketing rows."
      }
    ],
    "notes": [
      "This excerpt stops at 420 K. Higher-temperature rows remain available in the source.",
      "$v_f$ and $v_g$ use different scales. Compute density as $\\rho=1/v$ after applying the scale.",
      "Here $\\sigma_f$ is surface tension, not the Stefan–Boltzmann constant.",
      "Using saturated-liquid properties for a nonsaturated liquid at the same temperature is an approximation that must be stated."
    ]
  }
},
{
  "table": {
    "id": "ht-plane-wall-transient",
    "title": "Dinding transien · koefisien satu suku",
    "description": "Hanya kolom dinding datar; $L$ adalah setengah tebal dan $Bi=hL/k$.",
    "presentation": "sheet",
    "provenance": "source-excerpt",
    "columns": [
      {
        "id": "bi",
        "label": "$Bi$",
        "unit": "—"
      },
      {
        "id": "zeta-wall",
        "label": "$\\zeta_1$",
        "unit": "$\\mathrm{rad}$"
      },
      {
        "id": "c-wall",
        "label": "$C_1$",
        "unit": "—"
      }
    ],
    "rows": [
      {"id": "bi-0-01", "values": {"bi": "0.01", "zeta-wall": "0.0998", "c-wall": "1.0017"}},
      {"id": "bi-0-02", "values": {"bi": "0.02", "zeta-wall": "0.1410", "c-wall": "1.0033"}},
      {"id": "bi-0-03", "values": {"bi": "0.03", "zeta-wall": "0.1723", "c-wall": "1.0049"}},
      {"id": "bi-0-04", "values": {"bi": "0.04", "zeta-wall": "0.1987", "c-wall": "1.0066"}},
      {"id": "bi-0-05", "values": {"bi": "0.05", "zeta-wall": "0.2218", "c-wall": "1.0082"}},
      {"id": "bi-0-06", "values": {"bi": "0.06", "zeta-wall": "0.2425", "c-wall": "1.0098"}},
      {"id": "bi-0-07", "values": {"bi": "0.07", "zeta-wall": "0.2615", "c-wall": "1.0114"}},
      {"id": "bi-0-08", "values": {"bi": "0.08", "zeta-wall": "0.2791", "c-wall": "1.0130"}},
      {"id": "bi-0-09", "values": {"bi": "0.09", "zeta-wall": "0.2956", "c-wall": "1.0145"}},
      {"id": "bi-0-10", "values": {"bi": "0.10", "zeta-wall": "0.3111", "c-wall": "1.0161"}},
      {"id": "bi-0-15", "values": {"bi": "0.15", "zeta-wall": "0.3779", "c-wall": "1.0237"}},
      {"id": "bi-0-20", "values": {"bi": "0.20", "zeta-wall": "0.4328", "c-wall": "1.0311"}},
      {"id": "bi-0-25", "values": {"bi": "0.25", "zeta-wall": "0.4801", "c-wall": "1.0382"}},
      {"id": "bi-0-30", "values": {"bi": "0.30", "zeta-wall": "0.5218", "c-wall": "1.0450"}},
      {"id": "bi-0-4", "values": {"bi": "0.4", "zeta-wall": "0.5932", "c-wall": "1.0580"}},
      {"id": "bi-0-5", "values": {"bi": "0.5", "zeta-wall": "0.6533", "c-wall": "1.0701"}},
      {"id": "bi-0-6", "values": {"bi": "0.6", "zeta-wall": "0.7051", "c-wall": "1.0814"}},
      {"id": "bi-0-7", "values": {"bi": "0.7", "zeta-wall": "0.7506", "c-wall": "1.0919"}},
      {"id": "bi-0-8", "values": {"bi": "0.8", "zeta-wall": "0.7910", "c-wall": "1.1016"}},
      {"id": "bi-0-9", "values": {"bi": "0.9", "zeta-wall": "0.8274", "c-wall": "1.1107"}},
      {"id": "bi-1-0", "values": {"bi": "1.0", "zeta-wall": "0.8603", "c-wall": "1.1191"}},
      {"id": "bi-2-0", "values": {"bi": "2.0", "zeta-wall": "1.0769", "c-wall": "1.1785"}},
      {"id": "bi-3-0", "values": {"bi": "3.0", "zeta-wall": "1.1925", "c-wall": "1.2102"}},
      {"id": "bi-4-0", "values": {"bi": "4.0", "zeta-wall": "1.2646", "c-wall": "1.2287"}},
      {"id": "bi-5-0", "values": {"bi": "5.0", "zeta-wall": "1.3138", "c-wall": "1.2402"}},
      {"id": "bi-6-0", "values": {"bi": "6.0", "zeta-wall": "1.3496", "c-wall": "1.2479"}},
      {"id": "bi-7-0", "values": {"bi": "7.0", "zeta-wall": "1.3766", "c-wall": "1.2532"}},
      {"id": "bi-8-0", "values": {"bi": "8.0", "zeta-wall": "1.3978", "c-wall": "1.2570"}},
      {"id": "bi-9-0", "values": {"bi": "9.0", "zeta-wall": "1.4149", "c-wall": "1.2598"}},
      {"id": "bi-10-0", "values": {"bi": "10.0", "zeta-wall": "1.4289", "c-wall": "1.2620"}},
      {"id": "bi-20-0", "values": {"bi": "20.0", "zeta-wall": "1.4961", "c-wall": "1.2699"}},
      {"id": "bi-30-0", "values": {"bi": "30.0", "zeta-wall": "1.5202", "c-wall": "1.2717"}},
      {"id": "bi-40-0", "values": {"bi": "40.0", "zeta-wall": "1.5325", "c-wall": "1.2723"}},
      {"id": "bi-50-0", "values": {"bi": "50.0", "zeta-wall": "1.5400", "c-wall": "1.2727"}},
      {"id": "bi-100-0", "values": {"bi": "100.0", "zeta-wall": "1.5552", "c-wall": "1.2731"}},
      {"id": "bi-infinity", "values": {"bi": "$\\infty$", "zeta-wall": "1.5708", "c-wall": "1.2733"}}
    ],
    "sources": [
      {
        "label": "Incropera dkk. · Fundamentals of Heat and Mass Transfer, edisi 7",
        "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
        "note": "Tabel 5.1, kolom Plane Wall, halaman cetak 301.",
        "pages": [
          327
        ]
      },
      {
        "label": "UP-2 2025 · lampiran tabel",
        "url": "https://drive.google.com/file/d/1NVVHbIPGmC-ce8lTFpwtAiYSrHFSnPrg/view",
        "note": "Lampiran UP-2 2025 memuat cuplikan Bi=0.4–6.0.",
        "pages": [
          2
        ]
      }
    ],
    "examAvailable": true,
    "notes": [
      "Untuk pendekatan satu suku, periksa $Fo=\\alpha t/L^2>0.2$ pada setiap arah.",
      "Interpolasi tabel memberi pendekatan. Akar yang dihitung dari $\\zeta\\tan\\zeta=Bi$ bukan baris tambahan tabel buku."
    ]
  },
  "english": {
    "title": "Transient plane wall · one-term coefficients",
    "description": "Plane-wall columns only; $L$ is the half-thickness and $Bi=hL/k$.",
    "columns": [
      {
        "id": "bi",
        "label": "$Bi$"
      },
      {
        "id": "zeta-wall",
        "label": "$\\zeta_1$"
      },
      {
        "id": "c-wall",
        "label": "$C_1$"
      }
    ],
    "sources": [
      {
        "label": "Incropera et al. · Fundamentals of Heat and Mass Transfer, 7th edition",
        "note": "Table 5.1, Plane Wall columns, printed page 301."
      },
      {
        "label": "UP-2 2025 · table appendix",
        "note": "The UP-2 2025 appendix includes Bi=0.4–6.0."
      }
    ],
    "notes": [
      "For a one-term approximation, check $Fo=\\alpha t/L^2>0.2$ in every direction.",
      "Table interpolation is approximate. Roots computed from $\\zeta\\tan\\zeta=Bi$ are not additional book-table rows."
    ]
  }
},
{
  "table": {
    "id": "ht-annulus-nu",
    "title": "Anulus laminar berkembang penuh · Nu",
    "description": "Satu permukaan terinsulasi dan permukaan lainnya bersuhu tetap.",
    "presentation": "inline",
    "provenance": "source-excerpt",
    "columns": [
      {
        "id": "ratio",
        "label": "$D_i/D_o$",
        "unit": "—"
      },
      {
        "id": "nu-inner",
        "label": "$Nu_i$",
        "unit": "—"
      },
      {
        "id": "nu-outer",
        "label": "$Nu_o$",
        "unit": "—"
      }
    ],
    "rows": [
      {"id": "ratio-0", "values": {"ratio": "0", "nu-inner": "—", "nu-outer": "3.66"}},
      {"id": "ratio-005", "values": {"ratio": "0.05", "nu-inner": "17.46", "nu-outer": "4.06"}},
      {"id": "ratio-010", "values": {"ratio": "0.10", "nu-inner": "11.56", "nu-outer": "4.11"}},
      {"id": "ratio-025", "values": {"ratio": "0.25", "nu-inner": "7.37", "nu-outer": "4.23"}},
      {"id": "ratio-050", "values": {"ratio": "0.50", "nu-inner": "5.74", "nu-outer": "4.43"}},
      {"id": "ratio-100", "values": {"ratio": "$\\approx1.00$", "nu-inner": "4.86", "nu-outer": "4.86"}}
    ],
    "sources": [
      {
        "label": "Incropera dkk. · Fundamentals of Heat and Mass Transfer, edisi 7",
        "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
        "note": "Tabel 8.2, halaman cetak 554.",
        "pages": [
          580
        ]
      },
      {
        "label": "UP-2 2025 · lampiran tabel",
        "url": "https://drive.google.com/file/d/1NVVHbIPGmC-ce8lTFpwtAiYSrHFSnPrg/view",
        "note": "Tabel 8.2 pada lampiran UP-2 2025.",
        "pages": [
          2
        ]
      }
    ],
    "examAvailable": true,
    "notes": [
      "Pakai $Nu_i$ bila permukaan dalam bersuhu tetap; pakai $Nu_o$ bila permukaan luar bersuhu tetap.",
      "Kedua Nu memakai $D_h=D_o-D_i$. Tanda — berarti nilai tidak tersedia pada batas geometri itu."
    ]
  },
  "english": {
    "title": "Fully developed laminar annulus · Nu",
    "description": "One surface is insulated and the other has a constant temperature.",
    "columns": [
      {
        "id": "ratio",
        "label": "$D_i/D_o$"
      },
      {
        "id": "nu-inner",
        "label": "$Nu_i$"
      },
      {
        "id": "nu-outer",
        "label": "$Nu_o$"
      }
    ],
    "sources": [
      {
        "label": "Incropera et al. · Fundamentals of Heat and Mass Transfer, 7th edition",
        "note": "Table 8.2, printed page 554."
      },
      {
        "label": "UP-2 2025 · table appendix",
        "note": "Table 8.2 in the UP-2 2025 appendix."
      }
    ],
    "notes": [
      "Use $Nu_i$ when the inner surface has a constant temperature; use $Nu_o$ when the outer surface has a constant temperature.",
      "Both Nusselt numbers use $D_h=D_o-D_i$. A dash denotes an unavailable value at that geometric limit."
    ]
  }
},
{
  "table": {
    "id": "ht-rohsenow",
    "title": "Rohsenow · pasangan permukaan dan air",
    "description": "Cuplikan untuk air saja. Pilih bahan dan kondisi permukaan yang sama dengan soal.",
    "presentation": "inline",
    "provenance": "source-excerpt",
    "columns": [
      {
        "id": "csf",
        "label": "$C_{s,f}$",
        "unit": "—"
      },
      {
        "id": "n",
        "label": "$n$",
        "unit": "—"
      }
    ],
    "rows": [
      {"id": "water-copper-scored", "label": "Air–tembaga, beralur", "values": {"csf": "0.0068", "n": "1.0"}},
      {"id": "water-copper-polished", "label": "Air–tembaga, dipoles", "values": {"csf": "0.0128", "n": "1.0"}},
      {"id": "water-stainless-etched", "label": "Air–baja tahan karat, etsa kimia", "values": {"csf": "0.0133", "n": "1.0"}},
      {"id": "water-stainless-polished", "label": "Air–baja tahan karat, poles mekanis", "values": {"csf": "0.0132", "n": "1.0"}},
      {"id": "water-stainless-ground", "label": "Air–baja tahan karat, gerinda dan poles", "values": {"csf": "0.0080", "n": "1.0"}},
      {"id": "water-brass", "label": "Air–kuningan", "values": {"csf": "0.0060", "n": "1.0"}},
      {"id": "water-nickel", "label": "Air–nikel", "values": {"csf": "0.006", "n": "1.0"}},
      {"id": "water-platinum", "label": "Air–platina", "values": {"csf": "0.0130", "n": "1.0"}}
    ],
    "sources": [
      {
        "label": "Incropera dkk. · Fundamentals of Heat and Mass Transfer, edisi 7",
        "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
        "note": "Tabel 10.1, delapan pasangan dengan air, halaman cetak 662.",
        "pages": [
          688
        ]
      }
    ],
    "examAvailable": true,
    "rowLabel": "Pasangan dan permukaan",
    "notes": [
      "Buku membatasi hubungan ini pada permukaan bersih. Koefisien untuk permukaan dipoles tidak otomatis berlaku pada permukaan beralur.",
      "Pasangan amonia pada UP-3 2024 memakai koefisien yang diberikan soal; jangan mengambilnya dari tabel air ini."
    ]
  },
  "english": {
    "title": "Rohsenow · surface–water pairs",
    "description": "Water-only excerpt. Match both the material and the surface condition to the problem.",
    "columns": [
      {
        "id": "csf",
        "label": "$C_{s,f}$"
      },
      {
        "id": "n",
        "label": "$n$"
      }
    ],
    "sources": [
      {
        "label": "Incropera et al. · Fundamentals of Heat and Mass Transfer, 7th edition",
        "note": "Table 10.1, eight water pairs, printed page 662."
      }
    ],
    "rowLabel": "Fluid–surface pair",
    "notes": [
      "The book restricts this correlation to clean surfaces. A polished-surface coefficient does not automatically apply to a scored surface.",
      "The UP-3 2024 ammonia problem uses supplied coefficients; do not take them from this water table."
    ],
    "rows": [
      {"id": "water-copper-scored", "label": "Water–copper, scored"},
      {"id": "water-copper-polished", "label": "Water–copper, polished"},
      {"id": "water-stainless-etched", "label": "Water–stainless steel, chemically etched"},
      {"id": "water-stainless-polished", "label": "Water–stainless steel, mechanically polished"},
      {"id": "water-stainless-ground", "label": "Water–stainless steel, ground and polished"},
      {"id": "water-brass", "label": "Water–brass"},
      {"id": "water-nickel", "label": "Water–nickel"},
      {"id": "water-platinum", "label": "Water–platinum"}
    ]
  }
},
{
  "table": {
    "id": "ht-erf",
    "title": "Fungsi galat · B.2",
    "description": "54 pasangan nilai, $0\\le\\eta\\le3$. Angka mengikuti tabel, bukan hasil fungsi invers.",
    "presentation": "sheet",
    "provenance": "source-excerpt",
    "columns": [
      {
        "id": "eta",
        "label": "$\\eta$",
        "unit": "—"
      },
      {
        "id": "erf",
        "label": "$\\operatorname{erf}(\\eta)$",
        "unit": "—"
      }
    ],
    "rows": [
      {"id": "eta-0-00", "values": {"eta": "0.00", "erf": "0.00000"}},
      {"id": "eta-0-02", "values": {"eta": "0.02", "erf": "0.02256"}},
      {"id": "eta-0-04", "values": {"eta": "0.04", "erf": "0.04511"}},
      {"id": "eta-0-06", "values": {"eta": "0.06", "erf": "0.06762"}},
      {"id": "eta-0-08", "values": {"eta": "0.08", "erf": "0.09008"}},
      {"id": "eta-0-10", "values": {"eta": "0.10", "erf": "0.11246"}},
      {"id": "eta-0-12", "values": {"eta": "0.12", "erf": "0.13476"}},
      {"id": "eta-0-14", "values": {"eta": "0.14", "erf": "0.15695"}},
      {"id": "eta-0-16", "values": {"eta": "0.16", "erf": "0.17901"}},
      {"id": "eta-0-18", "values": {"eta": "0.18", "erf": "0.20094"}},
      {"id": "eta-0-20", "values": {"eta": "0.20", "erf": "0.22270"}},
      {"id": "eta-0-22", "values": {"eta": "0.22", "erf": "0.24430"}},
      {"id": "eta-0-24", "values": {"eta": "0.24", "erf": "0.26570"}},
      {"id": "eta-0-26", "values": {"eta": "0.26", "erf": "0.28690"}},
      {"id": "eta-0-28", "values": {"eta": "0.28", "erf": "0.30788"}},
      {"id": "eta-0-30", "values": {"eta": "0.30", "erf": "0.32863"}},
      {"id": "eta-0-32", "values": {"eta": "0.32", "erf": "0.34913"}},
      {"id": "eta-0-34", "values": {"eta": "0.34", "erf": "0.36936"}},
      {"id": "eta-0-36", "values": {"eta": "0.36", "erf": "0.38933"}},
      {"id": "eta-0-38", "values": {"eta": "0.38", "erf": "0.40901"}},
      {"id": "eta-0-40", "values": {"eta": "0.40", "erf": "0.42839"}},
      {"id": "eta-0-44", "values": {"eta": "0.44", "erf": "0.46622"}},
      {"id": "eta-0-48", "values": {"eta": "0.48", "erf": "0.50275"}},
      {"id": "eta-0-52", "values": {"eta": "0.52", "erf": "0.53790"}},
      {"id": "eta-0-56", "values": {"eta": "0.56", "erf": "0.57162"}},
      {"id": "eta-0-60", "values": {"eta": "0.60", "erf": "0.60386"}},
      {"id": "eta-0-64", "values": {"eta": "0.64", "erf": "0.63459"}},
      {"id": "eta-0-68", "values": {"eta": "0.68", "erf": "0.66378"}},
      {"id": "eta-0-72", "values": {"eta": "0.72", "erf": "0.69143"}},
      {"id": "eta-0-76", "values": {"eta": "0.76", "erf": "0.71754"}},
      {"id": "eta-0-80", "values": {"eta": "0.80", "erf": "0.74210"}},
      {"id": "eta-0-84", "values": {"eta": "0.84", "erf": "0.76514"}},
      {"id": "eta-0-88", "values": {"eta": "0.88", "erf": "0.78669"}},
      {"id": "eta-0-92", "values": {"eta": "0.92", "erf": "0.80677"}},
      {"id": "eta-0-96", "values": {"eta": "0.96", "erf": "0.82542"}},
      {"id": "eta-1-00", "values": {"eta": "1.00", "erf": "0.84270"}},
      {"id": "eta-1-04", "values": {"eta": "1.04", "erf": "0.85865"}},
      {"id": "eta-1-08", "values": {"eta": "1.08", "erf": "0.87333"}},
      {"id": "eta-1-12", "values": {"eta": "1.12", "erf": "0.88679"}},
      {"id": "eta-1-16", "values": {"eta": "1.16", "erf": "0.89910"}},
      {"id": "eta-1-20", "values": {"eta": "1.20", "erf": "0.91031"}},
      {"id": "eta-1-30", "values": {"eta": "1.30", "erf": "0.93401"}},
      {"id": "eta-1-40", "values": {"eta": "1.40", "erf": "0.95228"}},
      {"id": "eta-1-50", "values": {"eta": "1.50", "erf": "0.96611"}},
      {"id": "eta-1-60", "values": {"eta": "1.60", "erf": "0.97635"}},
      {"id": "eta-1-70", "values": {"eta": "1.70", "erf": "0.98379"}},
      {"id": "eta-1-80", "values": {"eta": "1.80", "erf": "0.98909"}},
      {"id": "eta-1-90", "values": {"eta": "1.90", "erf": "0.99279"}},
      {"id": "eta-2-00", "values": {"eta": "2.00", "erf": "0.99532"}},
      {"id": "eta-2-20", "values": {"eta": "2.20", "erf": "0.99814"}},
      {"id": "eta-2-40", "values": {"eta": "2.40", "erf": "0.99931"}},
      {"id": "eta-2-60", "values": {"eta": "2.60", "erf": "0.99976"}},
      {"id": "eta-2-80", "values": {"eta": "2.80", "erf": "0.99992"}},
      {"id": "eta-3-00", "values": {"eta": "3.00", "erf": "0.99998"}}
    ],
    "sources": [
      {
        "label": "UP-4 2024 · foto lampiran fungsi galat",
        "url": "https://drive.google.com/file/d/1n6BmlrYkBIIfiIECTZSfBsf-oXI40G3z/view",
        "note": "Foto kedua UP-4 2024, bagian Gaussian Error Function; semua 54 pasangan cocok dengan B.2."
      },
      {
        "label": "Incropera dkk. · Fundamentals of Heat and Mass Transfer, edisi 7",
        "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
        "note": "Lampiran B.2, halaman cetak 1015.",
        "pages": [
          1041
        ]
      }
    ],
    "examAvailable": true,
    "notes": [
      "$\\operatorname{erfc}(\\eta)=1-\\operatorname{erf}(\\eta)$. Pastikan rasio soal memakai fungsi yang tepat.",
      "Untuk nilai di antara dua baris, interpolasikan kedua pasangan. Hasil invers numerik dapat sedikit berbeda karena fungsi ini melengkung."
    ]
  },
  "english": {
    "title": "Error function · B.2",
    "description": "54 value pairs, $0\\le\\eta\\le3$. Values follow the table, not an inverse-function solver.",
    "columns": [
      {
        "id": "eta",
        "label": "$\\eta$"
      },
      {
        "id": "erf",
        "label": "$\\operatorname{erf}(\\eta)$"
      }
    ],
    "sources": [
      {
        "label": "UP-4 2024 · error-function appendix photograph",
        "note": "Second UP-4 2024 photograph, Gaussian Error Function section; all 54 pairs match B.2."
      },
      {
        "label": "Incropera et al. · Fundamentals of Heat and Mass Transfer, 7th edition",
        "note": "Appendix B.2, printed page 1015."
      }
    ],
    "notes": [
      "$\\operatorname{erfc}(\\eta)=1-\\operatorname{erf}(\\eta)$. Match the function to the problem’s normalized ratio.",
      "For a value between rows, interpolate both pairs. A numerical inverse can differ slightly because the function is curved."
    ]
  }
},
{
  "table": {
    "id": "ht-blackbody-fraction",
    "title": "Fraksi radiasi benda hitam · 12.2",
    "description": "61 pasangan $\\lambda T$ dan fraksi kumulatif. Kolom intensitas pada buku tidak disalin.",
    "presentation": "sheet",
    "provenance": "source-excerpt",
    "columns": [
      {
        "id": "lambda-t",
        "label": "$\\lambda T$",
        "unit": "$\\mu\\mathrm{m\\,K}$"
      },
      {
        "id": "fraction",
        "label": "$F_{0\\to\\lambda}$",
        "unit": "—"
      }
    ],
    "rows": [
      {"id": "lt-200", "values": {"lambda-t": "200", "fraction": "0.000000"}},
      {"id": "lt-400", "values": {"lambda-t": "400", "fraction": "0.000000"}},
      {"id": "lt-600", "values": {"lambda-t": "600", "fraction": "0.000000"}},
      {"id": "lt-800", "values": {"lambda-t": "800", "fraction": "0.000016"}},
      {"id": "lt-1000", "values": {"lambda-t": "1000", "fraction": "0.000321"}},
      {"id": "lt-1200", "values": {"lambda-t": "1200", "fraction": "0.002134"}},
      {"id": "lt-1400", "values": {"lambda-t": "1400", "fraction": "0.007790"}},
      {"id": "lt-1600", "values": {"lambda-t": "1600", "fraction": "0.019718"}},
      {"id": "lt-1800", "values": {"lambda-t": "1800", "fraction": "0.039341"}},
      {"id": "lt-2000", "values": {"lambda-t": "2000", "fraction": "0.066728"}},
      {"id": "lt-2200", "values": {"lambda-t": "2200", "fraction": "0.100888"}},
      {"id": "lt-2400", "values": {"lambda-t": "2400", "fraction": "0.140256"}},
      {"id": "lt-2600", "values": {"lambda-t": "2600", "fraction": "0.183120"}},
      {"id": "lt-2800", "values": {"lambda-t": "2800", "fraction": "0.227897"}},
      {"id": "lt-2898", "values": {"lambda-t": "2898", "fraction": "0.250108"}},
      {"id": "lt-3000", "values": {"lambda-t": "3000", "fraction": "0.273232"}},
      {"id": "lt-3200", "values": {"lambda-t": "3200", "fraction": "0.318102"}},
      {"id": "lt-3400", "values": {"lambda-t": "3400", "fraction": "0.361735"}},
      {"id": "lt-3600", "values": {"lambda-t": "3600", "fraction": "0.403607"}},
      {"id": "lt-3800", "values": {"lambda-t": "3800", "fraction": "0.443382"}},
      {"id": "lt-4000", "values": {"lambda-t": "4000", "fraction": "0.480877"}},
      {"id": "lt-4200", "values": {"lambda-t": "4200", "fraction": "0.516014"}},
      {"id": "lt-4400", "values": {"lambda-t": "4400", "fraction": "0.548796"}},
      {"id": "lt-4600", "values": {"lambda-t": "4600", "fraction": "0.579280"}},
      {"id": "lt-4800", "values": {"lambda-t": "4800", "fraction": "0.607559"}},
      {"id": "lt-5000", "values": {"lambda-t": "5000", "fraction": "0.633747"}},
      {"id": "lt-5200", "values": {"lambda-t": "5200", "fraction": "0.658970"}},
      {"id": "lt-5400", "values": {"lambda-t": "5400", "fraction": "0.680360"}},
      {"id": "lt-5600", "values": {"lambda-t": "5600", "fraction": "0.701046"}},
      {"id": "lt-5800", "values": {"lambda-t": "5800", "fraction": "0.720158"}},
      {"id": "lt-6000", "values": {"lambda-t": "6000", "fraction": "0.737818"}},
      {"id": "lt-6200", "values": {"lambda-t": "6200", "fraction": "0.754140"}},
      {"id": "lt-6400", "values": {"lambda-t": "6400", "fraction": "0.769234"}},
      {"id": "lt-6600", "values": {"lambda-t": "6600", "fraction": "0.783199"}},
      {"id": "lt-6800", "values": {"lambda-t": "6800", "fraction": "0.796129"}},
      {"id": "lt-7000", "values": {"lambda-t": "7000", "fraction": "0.808109"}},
      {"id": "lt-7200", "values": {"lambda-t": "7200", "fraction": "0.819217"}},
      {"id": "lt-7400", "values": {"lambda-t": "7400", "fraction": "0.829527"}},
      {"id": "lt-7600", "values": {"lambda-t": "7600", "fraction": "0.839102"}},
      {"id": "lt-7800", "values": {"lambda-t": "7800", "fraction": "0.848005"}},
      {"id": "lt-8000", "values": {"lambda-t": "8000", "fraction": "0.856288"}},
      {"id": "lt-8500", "values": {"lambda-t": "8500", "fraction": "0.874608"}},
      {"id": "lt-9000", "values": {"lambda-t": "9000", "fraction": "0.890029"}},
      {"id": "lt-9500", "values": {"lambda-t": "9500", "fraction": "0.903085"}},
      {"id": "lt-10000", "values": {"lambda-t": "10000", "fraction": "0.914199"}},
      {"id": "lt-10500", "values": {"lambda-t": "10500", "fraction": "0.923710"}},
      {"id": "lt-11000", "values": {"lambda-t": "11000", "fraction": "0.931890"}},
      {"id": "lt-11500", "values": {"lambda-t": "11500", "fraction": "0.939959"}},
      {"id": "lt-12000", "values": {"lambda-t": "12000", "fraction": "0.945098"}},
      {"id": "lt-13000", "values": {"lambda-t": "13000", "fraction": "0.955139"}},
      {"id": "lt-14000", "values": {"lambda-t": "14000", "fraction": "0.962898"}},
      {"id": "lt-15000", "values": {"lambda-t": "15000", "fraction": "0.969981"}},
      {"id": "lt-16000", "values": {"lambda-t": "16000", "fraction": "0.973814"}},
      {"id": "lt-18000", "values": {"lambda-t": "18000", "fraction": "0.980860"}},
      {"id": "lt-20000", "values": {"lambda-t": "20000", "fraction": "0.985602"}},
      {"id": "lt-25000", "values": {"lambda-t": "25000", "fraction": "0.992215"}},
      {"id": "lt-30000", "values": {"lambda-t": "30000", "fraction": "0.995340"}},
      {"id": "lt-40000", "values": {"lambda-t": "40000", "fraction": "0.997967"}},
      {"id": "lt-50000", "values": {"lambda-t": "50000", "fraction": "0.998953"}},
      {"id": "lt-75000", "values": {"lambda-t": "75000", "fraction": "0.999713"}},
      {"id": "lt-100000", "values": {"lambda-t": "100000", "fraction": "0.999905"}}
    ],
    "sources": [
      {
        "label": "Incropera dkk. · Fundamentals of Heat and Mass Transfer, edisi 7",
        "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
        "note": "Tabel 12.2, halaman cetak 786–787; hanya kolom λT dan F.",
        "pages": [
          812,
          813
        ]
      }
    ],
    "examAvailable": true,
    "notes": [
      "Gunakan panjang gelombang dalam mikrometer dan suhu mutlak dalam kelvin. Fraksi pita adalah selisih dua nilai kumulatif.",
      "UP-4 2025 mencetak mm. Baris 4000 dan 7000 hanya berlaku untuk penafsiran alternatif µm yang dibahas terpisah; angka itu tidak mengubah satuan naskah."
    ]
  },
  "english": {
    "title": "Blackbody radiation fractions · 12.2",
    "description": "61 pairs of $\\lambda T$ and cumulative fraction. The book’s intensity columns are omitted.",
    "columns": [
      {
        "id": "lambda-t",
        "label": "$\\lambda T$"
      },
      {
        "id": "fraction",
        "label": "$F_{0\\to\\lambda}$"
      }
    ],
    "sources": [
      {
        "label": "Incropera et al. · Fundamentals of Heat and Mass Transfer, 7th edition",
        "note": "Table 12.2, printed pages 786–787; λT and F columns only."
      }
    ],
    "notes": [
      "Use wavelength in micrometers and absolute temperature in kelvin. A band fraction is the difference of two cumulative values.",
      "UP-4 2025 prints mm. Rows 4000 and 7000 apply only to the separately discussed µm interpretation; these rows do not change the printed units."
    ]
  }
},
{
  "table": {
    "id": "ht-physical-constants",
    "title": "Konstanta yang dicetak buku",
    "description": "Enam konstanta yang dipakai pada radiasi dan konveksi bebas.",
    "presentation": "inline",
    "provenance": "source-excerpt",
    "columns": [
      {
        "id": "symbol",
        "label": "Simbol"
      },
      {
        "id": "value",
        "label": "Nilai"
      },
      {
        "id": "unit",
        "label": "Satuan"
      }
    ],
    "rows": [
      {"id": "sigma", "label": "Stefan–Boltzmann", "values": {"symbol": "$\\sigma$", "value": "$5.670\\times10^{-8}$", "unit": "$\\mathrm{W/(m^2K^4)}$"}},
      {"id": "gravity", "label": "Percepatan gravitasi", "values": {"symbol": "$g$", "value": "9.807", "unit": "$\\mathrm{m/s^2}$"}},
      {"id": "planck-c1", "label": "Konstanta radiasi pertama", "values": {"symbol": "$C_1$", "value": "$3.742\\times10^8$", "unit": "$\\mathrm{W\\,\\mu m^4/m^2}$"}},
      {"id": "planck-c2", "label": "Konstanta radiasi kedua", "values": {"symbol": "$C_2$", "value": "$1.439\\times10^4$", "unit": "$\\mathrm{\\mu m\\,K}$"}},
      {"id": "wien", "label": "Konstanta pergeseran Wien", "values": {"symbol": "$C_3$", "value": "2898", "unit": "$\\mathrm{\\mu m\\,K}$"}},
      {"id": "atmosphere", "label": "Tekanan atmosfer standar", "values": {"symbol": "$p$", "value": "101325", "unit": "$\\mathrm{Pa}$"}}
    ],
    "sources": [
      {
        "label": "Incropera dkk. · Fundamentals of Heat and Mass Transfer, edisi 7",
        "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
        "note": "Halaman Physical Constants pada sampul belakang PDF; nomor cetak tidak tersedia.",
        "pages": [
          1076
        ]
      }
    ],
    "examAvailable": true,
    "rowLabel": "Konstanta",
    "notes": [
      "Presisi mengikuti buku. Pembulatan $g=9.81\\,\\mathrm{m/s^2}$ serta nilai $\\sigma=5.6704\\times10^{-8}$ pada beberapa pembahasan dicatat sebagai nilai model tersendiri."
    ]
  },
  "english": {
    "title": "Constants printed in the book",
    "description": "Six constants relevant to radiation and natural convection.",
    "columns": [
      {
        "id": "symbol",
        "label": "Symbol"
      },
      {
        "id": "value",
        "label": "Value"
      },
      {
        "id": "unit",
        "label": "Unit"
      }
    ],
    "sources": [
      {
        "label": "Incropera et al. · Fundamentals of Heat and Mass Transfer, 7th edition",
        "note": "Physical Constants page at the back of the PDF; no printed page number."
      }
    ],
    "rowLabel": "Constant",
    "notes": [
      "Precision follows the book. The rounded $g=9.81\\,\\mathrm{m/s^2}$ and $\\sigma=5.6704\\times10^{-8}$ used in some solutions are recorded separately as model values."
    ],
    "rows": [
      {"id": "sigma", "label": "Stefan–Boltzmann"},
      {"id": "gravity", "label": "Gravitational acceleration"},
      {"id": "planck-c1", "label": "First radiation constant"},
      {"id": "planck-c2", "label": "Second radiation constant"},
      {"id": "wien", "label": "Wien displacement constant"},
      {"id": "atmosphere", "label": "Standard atmospheric pressure"}
    ]
  }
},
{
  "table": {
    "id": "ht-ammonia-exam2024",
    "title": "Amonia · angka pada lampiran UP-3 2024",
    "description": "Transkripsi satu baris soal yang bermasalah, bukan tabel acuan amonia yang tervalidasi.",
    "presentation": "sheet",
    "provenance": "source-excerpt",
    "columns": [
      {
        "id": "temperature",
        "label": "$T$",
        "unit": "$^\\circ\\mathrm C$"
      },
      {
        "id": "rho-liquid",
        "label": "$\\rho_l$",
        "unit": "$\\mathrm{kg/m^3}$"
      },
      {
        "id": "rho-vapor",
        "label": "$\\rho_v$",
        "unit": "$\\mathrm{kg/m^3}$"
      },
      {
        "id": "h-liquid",
        "label": "$h_l$",
        "unit": "$\\mathrm{kJ/kg}$"
      },
      {
        "id": "h-vapor",
        "label": "$h_v$",
        "unit": "$\\mathrm{kJ/kg}$"
      },
      {
        "id": "cp-liquid",
        "label": "$c_{p,l}$",
        "unit": "$\\mathrm{kJ/(kg\\,K)}$"
      },
      {
        "id": "mu-liquid",
        "label": "$\\mu_l$",
        "unit": "$\\mu\\mathrm{Pa\\,s}$"
      }
    ],
    "rows": [
      {"id": "t-minus15", "values": {"temperature": "-15.000", "rho-liquid": "658.65", "rho-vapor": "19.659", "h-liquid": "274.37", "h-vapor": "1587.5", "cp-liquid": "45.385", "mu-liquid": "201.73"}}
    ],
    "sources": [
      {
        "label": "UP-3 2024 · foto lampiran sifat amonia",
        "url": "https://drive.google.com/file/d/18RA3OrIL3bVD13mw4N9z1Y7DPK-cDpN0/view",
        "note": "Foto kedua UP-3 2024, tabel Ammonia Properties, baris −15 °C. Kolom dipilih sesuai pemakaian pada pembahasan."
      }
    ],
    "notes": [
      "Pertahankan angka dan satuan cetak untuk mengaudit soal. Nilai $c_{p,l}=45.385\\,\\mathrm{kJ/(kg\\,K)}$ serta beberapa data lain memerlukan konfirmasi sumber.",
      "Lampiran tidak memberi $k_l$ atau $Pr_l$. Tanpa salah satunya, fluks Rohsenow tidak memiliki satu nilai numerik yang terdefinisi.",
      "Kalor laten $h_{fg}=1587.5-274.37=1313.13\\,\\mathrm{kJ/kg}$ merupakan hasil pengurangan, bukan kolom yang tercetak."
    ]
  },
  "english": {
    "title": "Ammonia · values printed in UP-3 2024",
    "description": "A transcription of one questionable exam row, not a validated ammonia reference table.",
    "columns": [
      {
        "id": "temperature",
        "label": "$T$"
      },
      {
        "id": "rho-liquid",
        "label": "$\\rho_l$"
      },
      {
        "id": "rho-vapor",
        "label": "$\\rho_v$"
      },
      {
        "id": "h-liquid",
        "label": "$h_l$"
      },
      {
        "id": "h-vapor",
        "label": "$h_v$"
      },
      {
        "id": "cp-liquid",
        "label": "$c_{p,l}$"
      },
      {
        "id": "mu-liquid",
        "label": "$\\mu_l$"
      }
    ],
    "sources": [
      {
        "label": "UP-3 2024 · ammonia-property appendix photograph",
        "note": "Second UP-3 2024 photograph, Ammonia Properties table, −15 °C row. Columns are limited to those used in the solution."
      }
    ],
    "notes": [
      "Printed values and units are retained to audit the question. The value $c_{p,l}=45.385\\,\\mathrm{kJ/(kg\\,K)}$ and other entries need source confirmation.",
      "The appendix supplies neither $k_l$ nor $Pr_l$. Without one of them, the Rohsenow heat flux has no determined numerical value.",
      "Latent heat $h_{fg}=1587.5-274.37=1313.13\\,\\mathrm{kJ/kg}$ is a calculated difference, not a printed column."
    ]
  }
},
{
  "table": {
    "id": "ht-wire-2024-data",
    "title": "Kawat UP-1 2024 · sifat yang diberikan",
    "description": "Nilai yang dipakai pada soal ini. Sifat dan koefisien tetap mengikuti kondisi yang dinyatakan soal.",
    "presentation": "inline",
    "provenance": "problem-data",
    "columns": [
      {
        "id": "symbol",
        "label": "Simbol"
      },
      {
        "id": "value",
        "label": "Nilai"
      },
      {
        "id": "unit",
        "label": "Satuan"
      }
    ],
    "rows": [
      {"id": "k-plastic", "label": "Konduktivitas plastik", "values": {"symbol": "$k_p$", "value": "0.15", "unit": "$\\mathrm{W/(m\\,K)}$"}},
      {"id": "h", "label": "Koefisien konveksi", "values": {"symbol": "$h$", "value": "24", "unit": "$\\mathrm{W/(m^2K)}$"}}
    ],
    "sources": [
      {
        "label": "UP1_Perpan_Essay_2024.pdf",
        "url": "https://drive.google.com/file/d/1-__nPL9OKePWbNCXRnbbiiZZh-ZpgYDj/view",
        "note": "Data yang diberikan pada soal.",
        "pages": [
          1
        ]
      }
    ],
    "rowLabel": "Besaran",
    "notes": [
      "Konduktivitas kawat tidak diberikan. Tabel ini tidak mengisi nilai yang hilang itu."
    ]
  },
  "english": {
    "title": "UP-1 2024 wire · supplied properties",
    "description": "Values used for this problem. Properties and coefficients follow the conditions stated in the question.",
    "columns": [
      {
        "id": "symbol",
        "label": "Symbol"
      },
      {
        "id": "value",
        "label": "Value"
      },
      {
        "id": "unit",
        "label": "Unit"
      }
    ],
    "sources": [
      {
        "label": "UP1_Perpan_Essay_2024.pdf",
        "note": "Values supplied by the question."
      }
    ],
    "rowLabel": "Quantity",
    "notes": [
      "Wire conductivity is not given. This table does not fill that missing input."
    ],
    "rows": [
      {"id": "k-plastic", "label": "Plastic conductivity"},
      {"id": "h", "label": "Convection coefficient"}
    ]
  }
},
{
  "table": {
    "id": "ht-buried-pipe-2024-data",
    "title": "Pipa tertanam UP-1 2024 · sifat",
    "description": "Nilai yang dipakai pada soal ini. Sifat dan koefisien tetap mengikuti kondisi yang dinyatakan soal.",
    "presentation": "inline",
    "provenance": "problem-data",
    "columns": [
      {
        "id": "symbol",
        "label": "Simbol"
      },
      {
        "id": "value",
        "label": "Nilai"
      },
      {
        "id": "unit",
        "label": "Satuan"
      }
    ],
    "rows": [
      {"id": "k-soil", "label": "Konduktivitas tanah", "values": {"symbol": "$k_g$", "value": "0.6", "unit": "$\\mathrm{W/(m\\,K)}$"}},
      {"id": "rho-oil", "label": "Massa jenis minyak", "values": {"symbol": "$\\rho$", "value": "900", "unit": "$\\mathrm{kg/m^3}$"}},
      {"id": "cp-oil", "label": "Kalor jenis minyak", "values": {"symbol": "$c_p$", "value": "2000", "unit": "$\\mathrm{J/(kg\\,K)}$"}}
    ],
    "sources": [
      {
        "label": "UP1_Perpan_Essay_2024.pdf",
        "url": "https://drive.google.com/file/d/1-__nPL9OKePWbNCXRnbbiiZZh-ZpgYDj/view",
        "note": "Data yang diberikan pada soal.",
        "pages": [
          1
        ]
      }
    ],
    "rowLabel": "Besaran"
  },
  "english": {
    "title": "UP-1 2024 buried pipe · properties",
    "description": "Values used for this problem. Properties and coefficients follow the conditions stated in the question.",
    "columns": [
      {
        "id": "symbol",
        "label": "Symbol"
      },
      {
        "id": "value",
        "label": "Value"
      },
      {
        "id": "unit",
        "label": "Unit"
      }
    ],
    "sources": [
      {
        "label": "UP1_Perpan_Essay_2024.pdf",
        "note": "Values supplied by the question."
      }
    ],
    "rowLabel": "Quantity",
    "rows": [
      {"id": "k-soil", "label": "Soil conductivity"},
      {"id": "rho-oil", "label": "Oil density"},
      {"id": "cp-oil", "label": "Oil heat capacity"}
    ]
  }
},
{
  "table": {
    "id": "ht-copper-2024-data",
    "title": "Bola tembaga UP-2 2024 · sifat padat",
    "description": "Nilai yang dipakai pada soal ini. Sifat dan koefisien tetap mengikuti kondisi yang dinyatakan soal.",
    "presentation": "inline",
    "provenance": "problem-data",
    "columns": [
      {
        "id": "symbol",
        "label": "Simbol"
      },
      {
        "id": "value",
        "label": "Nilai"
      },
      {
        "id": "unit",
        "label": "Satuan"
      }
    ],
    "rows": [
      {"id": "k", "label": "Konduktivitas tembaga", "values": {"symbol": "$k_s$", "value": "392", "unit": "$\\mathrm{W/(m\\,K)}$"}},
      {"id": "rho", "label": "Massa jenis tembaga", "values": {"symbol": "$\\rho_s$", "value": "8933", "unit": "$\\mathrm{kg/m^3}$"}},
      {"id": "cp", "label": "Kalor jenis tembaga", "values": {"symbol": "$c_{p,s}$", "value": "389", "unit": "$\\mathrm{J/(kg\\,K)}$"}}
    ],
    "sources": [
      {
        "label": "UP2_Perpan_Essay_2024.pdf",
        "url": "https://drive.google.com/file/d/1nO0AJk0A_97xeoXEI4ZjU9Ee8H8en3CA/view",
        "note": "Data yang diberikan pada soal.",
        "pages": [
          1
        ]
      }
    ],
    "rowLabel": "Besaran",
    "notes": [
      "Soal juga mencetak $\\alpha=29.0\\times10^{-6}\\,\\mathrm{m^2/s}$, yang tidak cocok dengan $k/(\\rho c_p)$. Pembahasan memakai tiga sifat di atas."
    ]
  },
  "english": {
    "title": "UP-2 2024 copper sphere · solid properties",
    "description": "Values used for this problem. Properties and coefficients follow the conditions stated in the question.",
    "columns": [
      {
        "id": "symbol",
        "label": "Symbol"
      },
      {
        "id": "value",
        "label": "Value"
      },
      {
        "id": "unit",
        "label": "Unit"
      }
    ],
    "sources": [
      {
        "label": "UP2_Perpan_Essay_2024.pdf",
        "note": "Values supplied by the question."
      }
    ],
    "rowLabel": "Quantity",
    "notes": [
      "The paper also prints $\\alpha=29.0\\times10^{-6}\\,\\mathrm{m^2/s}$, inconsistent with $k/(\\rho c_p)$. The solution uses the three properties above."
    ],
    "rows": [
      {"id": "k", "label": "Copper conductivity"},
      {"id": "rho", "label": "Copper density"},
      {"id": "cp", "label": "Copper heat capacity"}
    ]
  }
},
{
  "table": {
    "id": "ht-sphere-air-2024-data",
    "title": "Bola tembaga UP-2 2024 · udara",
    "description": "Nilai yang dipakai pada soal ini. Sifat dan koefisien tetap mengikuti kondisi yang dinyatakan soal.",
    "presentation": "inline",
    "provenance": "problem-data",
    "columns": [
      {
        "id": "symbol",
        "label": "Simbol"
      },
      {
        "id": "value",
        "label": "Nilai"
      },
      {
        "id": "unit",
        "label": "Satuan"
      }
    ],
    "rows": [
      {"id": "rho", "label": "Massa jenis udara, 573 K", "values": {"symbol": "$\\rho_f$", "value": "0.596", "unit": "$\\mathrm{kg/m^3}$"}},
      {"id": "k", "label": "Konduktivitas udara, 573 K", "values": {"symbol": "$k_f$", "value": "0.0429", "unit": "$\\mathrm{W/(m\\,K)}$"}},
      {"id": "mu", "label": "Viskositas udara, 573 K", "values": {"symbol": "$\\mu_f$", "value": "$29.322\\times10^{-6}$", "unit": "$\\mathrm{Pa\\,s}$"}},
      {"id": "pr", "label": "Prandtl udara, 573 K", "values": {"symbol": "$Pr$", "value": "0.71", "unit": "—"}},
      {"id": "mu-surface", "label": "Viskositas di permukaan awal, 303 K", "values": {"symbol": "$\\mu_{f,s}$", "value": "$18.6815\\times10^{-6}$", "unit": "$\\mathrm{Pa\\,s}$"}}
    ],
    "sources": [
      {
        "label": "UP2_Perpan_Essay_2024.pdf",
        "url": "https://drive.google.com/file/d/1nO0AJk0A_97xeoXEI4ZjU9Ee8H8en3CA/view",
        "note": "Data yang diberikan pada soal.",
        "pages": [
          1
        ]
      }
    ],
    "rowLabel": "Besaran",
    "notes": [
      "Angka ini tercetak pada halaman 1 soal. Nilainya bukan hasil interpolasi A.4; jangan menggantinya diam-diam dengan data udara buku."
    ]
  },
  "english": {
    "title": "UP-2 2024 copper sphere · air inputs",
    "description": "Values used for this problem. Properties and coefficients follow the conditions stated in the question.",
    "columns": [
      {
        "id": "symbol",
        "label": "Symbol"
      },
      {
        "id": "value",
        "label": "Value"
      },
      {
        "id": "unit",
        "label": "Unit"
      }
    ],
    "sources": [
      {
        "label": "UP2_Perpan_Essay_2024.pdf",
        "note": "Values supplied by the question."
      }
    ],
    "rowLabel": "Quantity",
    "notes": [
      "These values are printed on exam page 1. They are not an A.4 interpolation; do not silently replace them with the book’s air data."
    ],
    "rows": [
      {"id": "rho", "label": "Air density, 573 K"},
      {"id": "k", "label": "Air conductivity, 573 K"},
      {"id": "mu", "label": "Air viscosity, 573 K"},
      {"id": "pr", "label": "Air Prandtl number, 573 K"},
      {"id": "mu-surface", "label": "Initial surface viscosity, 303 K"}
    ]
  }
},
{
  "table": {
    "id": "ht-oil-pipe-2024-data",
    "title": "Pipa minyak UP-2 2024 · sifat",
    "description": "Nilai yang dipakai pada soal ini. Sifat dan koefisien tetap mengikuti kondisi yang dinyatakan soal.",
    "presentation": "inline",
    "provenance": "problem-data",
    "columns": [
      {
        "id": "symbol",
        "label": "Simbol"
      },
      {
        "id": "value",
        "label": "Nilai"
      },
      {
        "id": "unit",
        "label": "Satuan"
      }
    ],
    "rows": [
      {"id": "cp", "label": "Kalor jenis minyak", "values": {"symbol": "$c_p$", "value": "2035", "unit": "$\\mathrm{J/(kg\\,K)}$"}},
      {"id": "k", "label": "Konduktivitas minyak", "values": {"symbol": "$k$", "value": "0.141", "unit": "$\\mathrm{W/(m\\,K)}$"}},
      {"id": "mu", "label": "Viskositas minyak", "values": {"symbol": "$\\mu$", "value": "0.0836", "unit": "$\\mathrm{Pa\\,s}$"}},
      {"id": "pr", "label": "Prandtl minyak", "values": {"symbol": "$Pr$", "value": "1200", "unit": "—"}}
    ],
    "sources": [
      {
        "label": "UP2_Perpan_Essay_2024.pdf",
        "url": "https://drive.google.com/file/d/1nO0AJk0A_97xeoXEI4ZjU9Ee8H8en3CA/view",
        "note": "Data yang diberikan pada soal.",
        "pages": [
          1
        ]
      }
    ],
    "rowLabel": "Besaran",
    "notes": [
      "$c_p$, $k$, dan $\\mu$ cocok dengan A.5 pada 330 K setelah konversi satuan. Namun soal memberi $Pr=1200$, bukan angka buku 1205."
    ]
  },
  "english": {
    "title": "UP-2 2024 oil pipe · properties",
    "description": "Values used for this problem. Properties and coefficients follow the conditions stated in the question.",
    "columns": [
      {
        "id": "symbol",
        "label": "Symbol"
      },
      {
        "id": "value",
        "label": "Value"
      },
      {
        "id": "unit",
        "label": "Unit"
      }
    ],
    "sources": [
      {
        "label": "UP2_Perpan_Essay_2024.pdf",
        "note": "Values supplied by the question."
      }
    ],
    "rowLabel": "Quantity",
    "notes": [
      "$c_p$, $k$, and $\\mu$ match A.5 at 330 K after unit conversion. The question supplies $Pr=1200$, rather than the book’s 1205."
    ],
    "rows": [
      {"id": "cp", "label": "Oil heat capacity"},
      {"id": "k", "label": "Oil conductivity"},
      {"id": "mu", "label": "Oil viscosity"},
      {"id": "pr", "label": "Oil Prandtl number"}
    ]
  }
},
{
  "table": {
    "id": "ht-ammonia-2024-coefficients",
    "title": "Amonia UP-3 2024 · koefisien soal",
    "description": "Nilai yang dipakai pada soal ini. Sifat dan koefisien tetap mengikuti kondisi yang dinyatakan soal.",
    "presentation": "inline",
    "provenance": "problem-data",
    "columns": [
      {
        "id": "symbol",
        "label": "Simbol"
      },
      {
        "id": "value",
        "label": "Nilai"
      },
      {
        "id": "unit",
        "label": "Satuan"
      }
    ],
    "rows": [
      {"id": "surface-tension", "label": "Tegangan permukaan", "values": {"symbol": "$\\sigma$", "value": "0.028", "unit": "$\\mathrm{N/m}$"}},
      {"id": "csf", "label": "Koefisien pasangan permukaan–fluida", "values": {"symbol": "$C_{s,f}$", "value": "0.013", "unit": "—"}},
      {"id": "n", "label": "Eksponen Prandtl", "values": {"symbol": "$n$", "value": "1", "unit": "—"}}
    ],
    "sources": [
      {
        "label": "UP3 (1)_Perpan_Essay_2024.jpg",
        "url": "https://drive.google.com/file/d/1j7yxKsmPS1af4F3uB3T4Ew7jqJWGOHof/view",
        "note": "Data yang diberikan pada soal."
      }
    ],
    "rowLabel": "Besaran",
    "notes": [
      "Koefisien berasal dari soal amonia, bukan dari tabel Rohsenow untuk air."
    ]
  },
  "english": {
    "title": "UP-3 2024 ammonia · supplied coefficients",
    "description": "Values used for this problem. Properties and coefficients follow the conditions stated in the question.",
    "columns": [
      {
        "id": "symbol",
        "label": "Symbol"
      },
      {
        "id": "value",
        "label": "Value"
      },
      {
        "id": "unit",
        "label": "Unit"
      }
    ],
    "sources": [
      {
        "label": "UP3 (1)_Perpan_Essay_2024.jpg",
        "note": "Values supplied by the question."
      }
    ],
    "rowLabel": "Quantity",
    "notes": [
      "These coefficients come from the ammonia question, not the water Rohsenow table."
    ],
    "rows": [
      {"id": "surface-tension", "label": "Surface tension"},
      {"id": "csf", "label": "Surface–fluid coefficient"},
      {"id": "n", "label": "Prandtl exponent"}
    ]
  }
},
{
  "table": {
    "id": "ht-condenser-2024-data",
    "title": "Kondensor UP-3 2024 · sifat dan koefisien",
    "description": "Nilai yang dipakai pada soal ini. Sifat dan koefisien tetap mengikuti kondisi yang dinyatakan soal.",
    "presentation": "inline",
    "provenance": "problem-data",
    "columns": [
      {
        "id": "symbol",
        "label": "Simbol"
      },
      {
        "id": "value",
        "label": "Nilai"
      },
      {
        "id": "unit",
        "label": "Satuan"
      }
    ],
    "rows": [
      {"id": "k-wall", "label": "Konduktivitas kuningan", "values": {"symbol": "$k_w$", "value": "110", "unit": "$\\mathrm{W/(m\\,K)}$"}},
      {"id": "ho", "label": "Koefisien kondensasi luar", "values": {"symbol": "$h_o$", "value": "10000", "unit": "$\\mathrm{W/(m^2K)}$"}},
      {"id": "mu", "label": "Viskositas air pendingin", "values": {"symbol": "$\\mu$", "value": "0.00096", "unit": "$\\mathrm{Pa\\,s}$"}},
      {"id": "k", "label": "Konduktivitas air pendingin", "values": {"symbol": "$k_f$", "value": "0.60", "unit": "$\\mathrm{W/(m\\,K)}$"}},
      {"id": "cp", "label": "Kalor jenis air pendingin", "values": {"symbol": "$c_p$", "value": "4180", "unit": "$\\mathrm{J/(kg\\,K)}$"}},
      {"id": "pr", "label": "Prandtl air pendingin", "values": {"symbol": "$Pr$", "value": "6.6", "unit": "—"}},
      {"id": "hfg", "label": "Kalor laten uap pada 37 °C", "values": {"symbol": "$h_{fg}$", "value": "2414", "unit": "$\\mathrm{kJ/kg}$"}}
    ],
    "sources": [
      {
        "label": "UP3 (1)_Perpan_Essay_2024.jpg",
        "url": "https://drive.google.com/file/d/1j7yxKsmPS1af4F3uB3T4Ew7jqJWGOHof/view",
        "note": "Data yang diberikan pada soal."
      }
    ],
    "rowLabel": "Besaran",
    "notes": [
      "Gunakan pendekatan sifat yang diberikan soal. Seluruh himpunan ini tidak berasal dari satu baris A.6."
    ]
  },
  "english": {
    "title": "UP-3 2024 condenser · properties and coefficients",
    "description": "Values used for this problem. Properties and coefficients follow the conditions stated in the question.",
    "columns": [
      {
        "id": "symbol",
        "label": "Symbol"
      },
      {
        "id": "value",
        "label": "Value"
      },
      {
        "id": "unit",
        "label": "Unit"
      }
    ],
    "sources": [
      {
        "label": "UP3 (1)_Perpan_Essay_2024.jpg",
        "note": "Values supplied by the question."
      }
    ],
    "rowLabel": "Quantity",
    "notes": [
      "Use the property approximations supplied by the question. This set is not copied from a single A.6 row."
    ],
    "rows": [
      {"id": "k-wall", "label": "Brass conductivity"},
      {"id": "ho", "label": "Outer condensation coefficient"},
      {"id": "mu", "label": "Cooling-water viscosity"},
      {"id": "k", "label": "Cooling-water conductivity"},
      {"id": "cp", "label": "Cooling-water heat capacity"},
      {"id": "pr", "label": "Cooling-water Prandtl number"},
      {"id": "hfg", "label": "Steam latent heat at 37 °C"}
    ]
  }
},
{
  "table": {
    "id": "ht-concrete-2025-data",
    "title": "Saluran beton UP-1 2025 · sifat",
    "description": "Nilai yang dipakai pada soal ini. Sifat dan koefisien tetap mengikuti kondisi yang dinyatakan soal.",
    "presentation": "inline",
    "provenance": "problem-data",
    "columns": [
      {
        "id": "symbol",
        "label": "Simbol"
      },
      {
        "id": "value",
        "label": "Nilai"
      },
      {
        "id": "unit",
        "label": "Satuan"
      }
    ],
    "rows": [
      {"id": "k", "label": "Konduktivitas beton", "values": {"symbol": "$k$", "value": "1.4", "unit": "$\\mathrm{W/(m\\,K)}$"}},
      {"id": "h", "label": "Koefisien konveksi luar", "values": {"symbol": "$h$", "value": "36", "unit": "$\\mathrm{W/(m^2K)}$"}}
    ],
    "sources": [
      {
        "label": "UP 1 MS3103 Sem 1 20252026.pdf",
        "url": "https://drive.google.com/file/d/1uoZEBtg_B7RgQiviyGVS5TVTiTfHPuWY/view",
        "note": "Data yang diberikan pada soal.",
        "pages": [
          1
        ]
      }
    ],
    "rowLabel": "Besaran"
  },
  "english": {
    "title": "UP-1 2025 concrete duct · properties",
    "description": "Values used for this problem. Properties and coefficients follow the conditions stated in the question.",
    "columns": [
      {
        "id": "symbol",
        "label": "Symbol"
      },
      {
        "id": "value",
        "label": "Value"
      },
      {
        "id": "unit",
        "label": "Unit"
      }
    ],
    "sources": [
      {
        "label": "UP 1 MS3103 Sem 1 20252026.pdf",
        "note": "Values supplied by the question."
      }
    ],
    "rowLabel": "Quantity",
    "rows": [
      {"id": "k", "label": "Concrete conductivity"},
      {"id": "h", "label": "Outer convection coefficient"}
    ]
  }
},
{
  "table": {
    "id": "ht-brick-2025-data",
    "title": "Bata UP-2 2025 · sifat",
    "description": "Nilai yang dipakai pada soal ini. Sifat dan koefisien tetap mengikuti kondisi yang dinyatakan soal.",
    "presentation": "inline",
    "provenance": "problem-data",
    "columns": [
      {
        "id": "symbol",
        "label": "Simbol"
      },
      {
        "id": "value",
        "label": "Nilai"
      },
      {
        "id": "unit",
        "label": "Satuan"
      }
    ],
    "rows": [
      {"id": "rho", "label": "Massa jenis bata", "values": {"symbol": "$\\rho$", "value": "2400", "unit": "$\\mathrm{kg/m^3}$"}},
      {"id": "k", "label": "Konduktivitas bata", "values": {"symbol": "$k$", "value": "1.9", "unit": "$\\mathrm{W/(m\\,K)}$"}},
      {"id": "cp", "label": "Kalor jenis bata", "values": {"symbol": "$c_p$", "value": "1130", "unit": "$\\mathrm{J/(kg\\,K)}$"}}
    ],
    "sources": [
      {
        "label": "UP 2 MS3103 Sem 1 20252026.pdf",
        "url": "https://drive.google.com/file/d/1NVVHbIPGmC-ce8lTFpwtAiYSrHFSnPrg/view",
        "note": "Data yang diberikan pada soal.",
        "pages": [
          1
        ]
      }
    ],
    "rowLabel": "Besaran"
  },
  "english": {
    "title": "UP-2 2025 brick · properties",
    "description": "Values used for this problem. Properties and coefficients follow the conditions stated in the question.",
    "columns": [
      {
        "id": "symbol",
        "label": "Symbol"
      },
      {
        "id": "value",
        "label": "Value"
      },
      {
        "id": "unit",
        "label": "Unit"
      }
    ],
    "sources": [
      {
        "label": "UP 2 MS3103 Sem 1 20252026.pdf",
        "note": "Values supplied by the question."
      }
    ],
    "rowLabel": "Quantity",
    "rows": [
      {"id": "rho", "label": "Brick density"},
      {"id": "k", "label": "Brick conductivity"},
      {"id": "cp", "label": "Brick heat capacity"}
    ]
  }
},
{
  "table": {
    "id": "ht-brick-eigenvalues",
    "title": "Bata UP-2 2025 · akar model",
    "description": "Nilai hasil penyelesaian persamaan akar, bukan salinan koefisien pada lampiran ujian.",
    "presentation": "inline",
    "provenance": "model-data",
    "columns": [
      {
        "id": "bi",
        "label": "$Bi$",
        "unit": "—"
      },
      {
        "id": "zeta",
        "label": "$\\zeta_1$",
        "unit": "$\\mathrm{rad}$"
      },
      {
        "id": "c",
        "label": "$C_1$",
        "unit": "—"
      }
    ],
    "rows": [
      {"id": "x", "label": "Arah x", "values": {"bi": "1.26316", "zeta": "0.934068", "c": "1.138771"}},
      {"id": "y", "label": "Arah y", "values": {"bi": "2.10526", "zeta": "1.092219", "c": "1.182748"}},
      {"id": "z", "label": "Arah z", "values": {"bi": "4.21053", "zeta": "1.276447", "c": "1.231580"}}
    ],
    "sources": [
      {
        "label": "Incropera dkk. · Fundamentals of Heat and Mass Transfer, edisi 7",
        "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
        "note": "Pers. (5.42b–c), halaman cetak 300. Akar dihitung dari ζ tan ζ = Bi; angka pada tabel ini adalah hasil model pembahasan.",
        "pages": [
          326
        ]
      }
    ],
    "rowLabel": "Arah",
    "notes": [
      "Arah z memiliki $Fo=0.126106<0.2$. Akar suku pertama tetap terdefinisi, tetapi suhu akhir memerlukan deret lebih dari satu suku."
    ]
  },
  "english": {
    "title": "UP-2 2025 brick · model roots",
    "description": "Values obtained by solving the eigenvalue equation, not copied from the exam appendix.",
    "columns": [
      {
        "id": "bi",
        "label": "$Bi$"
      },
      {
        "id": "zeta",
        "label": "$\\zeta_1$"
      },
      {
        "id": "c",
        "label": "$C_1$"
      }
    ],
    "sources": [
      {
        "label": "Incropera et al. · Fundamentals of Heat and Mass Transfer, 7th edition",
        "note": "Equations (5.42b–c), printed page 300. Roots are computed from ζ tan ζ = Bi; these table entries are solution-model results."
      }
    ],
    "rowLabel": "Direction",
    "notes": [
      "The z direction has $Fo=0.126106<0.2$. Its first root remains defined, but the final temperature requires more than one series term."
    ],
    "rows": [
      {"id": "x", "label": "x direction"},
      {"id": "y", "label": "y direction"},
      {"id": "z", "label": "z direction"}
    ]
  }
},
{
  "table": {
    "id": "ht-hx-2025-data",
    "title": "Penukar kalor UP-3 2025 · kalor jenis",
    "description": "Nilai yang dipakai pada soal ini. Sifat dan koefisien tetap mengikuti kondisi yang dinyatakan soal.",
    "presentation": "inline",
    "provenance": "problem-data",
    "columns": [
      {
        "id": "symbol",
        "label": "Simbol"
      },
      {
        "id": "value",
        "label": "Nilai"
      },
      {
        "id": "unit",
        "label": "Satuan"
      }
    ],
    "rows": [
      {"id": "cp-oil", "label": "Kalor jenis minyak", "values": {"symbol": "$c_{p,h}$", "value": "2100", "unit": "$\\mathrm{J/(kg\\,K)}$"}},
      {"id": "cp-water", "label": "Kalor jenis air", "values": {"symbol": "$c_{p,c}$", "value": "4175", "unit": "$\\mathrm{J/(kg\\,K)}$"}}
    ],
    "sources": [
      {
        "label": "UP 3 MS3103 Sem 1 20252026.pdf",
        "url": "https://drive.google.com/file/d/1_Ir3C7bPrQ2nGNaD8e7hCLwhkxuxiXUf/view",
        "note": "Data yang diberikan pada soal.",
        "pages": [
          1
        ]
      }
    ],
    "rowLabel": "Besaran"
  },
  "english": {
    "title": "UP-3 2025 heat exchanger · heat capacities",
    "description": "Values used for this problem. Properties and coefficients follow the conditions stated in the question.",
    "columns": [
      {
        "id": "symbol",
        "label": "Symbol"
      },
      {
        "id": "value",
        "label": "Value"
      },
      {
        "id": "unit",
        "label": "Unit"
      }
    ],
    "sources": [
      {
        "label": "UP 3 MS3103 Sem 1 20252026.pdf",
        "note": "Values supplied by the question."
      }
    ],
    "rowLabel": "Quantity",
    "rows": [
      {"id": "cp-oil", "label": "Oil heat capacity"},
      {"id": "cp-water", "label": "Water heat capacity"}
    ]
  }
},
{
  "table": {
    "id": "ht-reaction-2025-data",
    "title": "Difusi–reaksi UP-4 2025 · masukan model",
    "description": "Nilai tambahan pada model pembahasan; asal dan perhitungannya dijelaskan di bawah.",
    "presentation": "inline",
    "provenance": "model-data",
    "columns": [
      {
        "id": "symbol",
        "label": "Simbol"
      },
      {
        "id": "value",
        "label": "Nilai"
      },
      {
        "id": "unit",
        "label": "Satuan"
      }
    ],
    "rows": [
      {"id": "diffusivity", "label": "Difusivitas setelah koreksi satuan", "values": {"symbol": "$D_{AB}$", "value": "$1.5\\times10^{-5}$", "unit": "$\\mathrm{m^2/s}$"}},
      {"id": "reaction", "label": "Koefisien reaksi permukaan", "values": {"symbol": "$k_s$", "value": "0.02", "unit": "$\\mathrm{m/s}$"}}
    ],
    "sources": [
      {
        "label": "UP 4 MS3103 Sem 1 20252026.pdf",
        "url": "https://drive.google.com/file/d/1tzEa3DepbzytZP6xLnTQtyXOTFxh-cHA/view",
        "note": "Data yang diberikan pada soal.",
        "pages": [
          1
        ]
      }
    ],
    "rowLabel": "Besaran",
    "notes": [
      "Naskah mencetak satuan difusivitas yang tidak sesuai dimensi. Nilai ini memakai koreksi $\\mathrm{m^2/s}$ yang dijelaskan pada pembahasan."
    ]
  },
  "english": {
    "title": "UP-4 2025 diffusion–reaction · model inputs",
    "description": "Additional solution-model values; their origin and calculation are stated below.",
    "columns": [
      {
        "id": "symbol",
        "label": "Symbol"
      },
      {
        "id": "value",
        "label": "Value"
      },
      {
        "id": "unit",
        "label": "Unit"
      }
    ],
    "sources": [
      {
        "label": "UP 4 MS3103 Sem 1 20252026.pdf",
        "note": "Values supplied by the question."
      }
    ],
    "rowLabel": "Quantity",
    "notes": [
      "The paper prints a dimensionally inconsistent diffusivity unit. This value uses the $\\mathrm{m^2/s}$ correction explained in the solution."
    ],
    "rows": [
      {"id": "diffusivity", "label": "Diffusivity after unit correction"},
      {"id": "reaction", "label": "Surface-reaction coefficient"}
    ]
  }
},
{
  "table": {
    "id": "ht-radiation-2024-data",
    "title": "Pelindung radiasi UP-4 2024 · emisivitas",
    "description": "Nilai yang dipakai pada soal ini. Sifat dan koefisien tetap mengikuti kondisi yang dinyatakan soal.",
    "presentation": "inline",
    "provenance": "problem-data",
    "columns": [
      {
        "id": "symbol",
        "label": "Simbol"
      },
      {
        "id": "value",
        "label": "Nilai"
      },
      {
        "id": "unit",
        "label": "Satuan"
      }
    ],
    "rows": [
      {"id": "epsilon-tube", "label": "Emisivitas pipa", "values": {"symbol": "$\\varepsilon_1$", "value": "0.80", "unit": "—"}},
      {"id": "epsilon-shield", "label": "Emisivitas pelindung", "values": {"symbol": "$\\varepsilon_2$", "value": "0.10", "unit": "—"}}
    ],
    "sources": [
      {
        "label": "UP4 (1)_Perpan_Essay_2024.jpg",
        "url": "https://drive.google.com/file/d/1I6eSs2KatMxC8Ah1-aRM6_4Sl2B6eagg/view",
        "note": "Data yang diberikan pada soal."
      }
    ],
    "rowLabel": "Besaran"
  },
  "english": {
    "title": "UP-4 2024 radiation shield · emissivities",
    "description": "Values used for this problem. Properties and coefficients follow the conditions stated in the question.",
    "columns": [
      {
        "id": "symbol",
        "label": "Symbol"
      },
      {
        "id": "value",
        "label": "Value"
      },
      {
        "id": "unit",
        "label": "Unit"
      }
    ],
    "sources": [
      {
        "label": "UP4 (1)_Perpan_Essay_2024.jpg",
        "note": "Values supplied by the question."
      }
    ],
    "rowLabel": "Quantity",
    "rows": [
      {"id": "epsilon-tube", "label": "Tube emissivity"},
      {"id": "epsilon-shield", "label": "Shield emissivity"}
    ]
  }
},
{
  "table": {
    "id": "ht-diffusion-2024-data",
    "title": "Karburisasi UP-4 2024 · difusivitas",
    "description": "Nilai yang dipakai pada soal ini. Sifat dan koefisien tetap mengikuti kondisi yang dinyatakan soal.",
    "presentation": "inline",
    "provenance": "problem-data",
    "columns": [
      {
        "id": "symbol",
        "label": "Simbol"
      },
      {
        "id": "value",
        "label": "Nilai"
      },
      {
        "id": "unit",
        "label": "Satuan"
      }
    ],
    "rows": [
      {"id": "diffusivity", "label": "Difusivitas karbon dalam baja pada 1500 K", "values": {"symbol": "$D$", "value": "$7.2\\times10^{-12}$", "unit": "$\\mathrm{m^2/s}$"}}
    ],
    "sources": [
      {
        "label": "UP4 (1)_Perpan_Essay_2024.jpg",
        "url": "https://drive.google.com/file/d/1I6eSs2KatMxC8Ah1-aRM6_4Sl2B6eagg/view",
        "note": "Data yang diberikan pada soal."
      }
    ],
    "rowLabel": "Besaran"
  },
  "english": {
    "title": "UP-4 2024 carburization · diffusivity",
    "description": "Values used for this problem. Properties and coefficients follow the conditions stated in the question.",
    "columns": [
      {
        "id": "symbol",
        "label": "Symbol"
      },
      {
        "id": "value",
        "label": "Value"
      },
      {
        "id": "unit",
        "label": "Unit"
      }
    ],
    "sources": [
      {
        "label": "UP4 (1)_Perpan_Essay_2024.jpg",
        "note": "Values supplied by the question."
      }
    ],
    "rowLabel": "Quantity",
    "rows": [
      {"id": "diffusivity", "label": "Carbon-in-steel diffusivity at 1500 K"}
    ]
  }
},
{
  "table": {
    "id": "ht-solution-constants",
    "title": "Konstanta pada hitungan pembahasan",
    "description": "Nilai tambahan pada model pembahasan; asal dan perhitungannya dijelaskan di bawah.",
    "presentation": "inline",
    "provenance": "model-data",
    "columns": [
      {
        "id": "symbol",
        "label": "Simbol"
      },
      {
        "id": "value",
        "label": "Nilai"
      },
      {
        "id": "unit",
        "label": "Satuan"
      }
    ],
    "rows": [
      {"id": "gravity", "label": "Gravitasi yang dibulatkan", "values": {"symbol": "$g$", "value": "9.81", "unit": "$\\mathrm{m/s^2}$"}},
      {"id": "sigma", "label": "Stefan–Boltzmann pada pembahasan historis", "values": {"symbol": "$\\sigma$", "value": "$5.6704\\times10^{-8}$", "unit": "$\\mathrm{W/(m^2K^4)}$"}}
    ],
    "sources": [
      {
        "label": "Incropera dkk. · Fundamentals of Heat and Mass Transfer, edisi 7",
        "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
        "note": "Konstanta buku sebagai acuan pembulatan; nilai pada tabel ini mengikuti konvensi hitungan yang dijelaskan dalam catatan.",
        "pages": [
          1076
        ]
      },
      {
        "label": "Pembahasan UP-4 2025 · radiasi",
        "url": "https://perpan.tutor.adihnursyam.com/?item=ht-2025-e4-q1",
        "note": "Presisi konstanta pada pembahasan radiasi historis."
      }
    ],
    "rowLabel": "Besaran",
    "notes": [
      "$g=9.81$ membulatkan 9.807 pada buku. Nilai $\\sigma=5.6704\\times10^{-8}$ mengikuti presisi hitungan pembahasan, bukan presisi cetak buku ($5.670\\times10^{-8}$)."
    ]
  },
  "english": {
    "title": "Constants used in solution calculations",
    "description": "Additional solution-model values; their origin and calculation are stated below.",
    "columns": [
      {
        "id": "symbol",
        "label": "Symbol"
      },
      {
        "id": "value",
        "label": "Value"
      },
      {
        "id": "unit",
        "label": "Unit"
      }
    ],
    "sources": [
      {
        "label": "Incropera et al. · Fundamentals of Heat and Mass Transfer, 7th edition",
        "note": "Book constants provide the rounding reference; this table follows the calculation conventions stated in its notes."
      },
      {
        "label": "UP-4 2025 worked radiation solution",
        "note": "Constant precision used in the historical radiation solution."
      }
    ],
    "rowLabel": "Quantity",
    "notes": [
      "$g=9.81$ rounds the book’s 9.807. The value $\\sigma=5.6704\\times10^{-8}$ follows the solution’s calculation precision, not the book’s printed precision ($5.670\\times10^{-8}$)."
    ],
    "rows": [
      {"id": "gravity", "label": "Rounded gravity"},
      {"id": "sigma", "label": "Stefan–Boltzmann in historical solutions"}
    ]
  }
},
{
  "table": {
    "id": "ht-up1-sphere-data",
    "title": "Mock UP-1 · sifat bola berpembangkit",
    "description": "Nilai yang dipakai pada soal ini. Sifat dan koefisien tetap mengikuti kondisi yang dinyatakan soal.",
    "presentation": "inline",
    "provenance": "problem-data",
    "columns": [
      {
        "id": "symbol",
        "label": "Simbol"
      },
      {
        "id": "value",
        "label": "Nilai"
      },
      {
        "id": "unit",
        "label": "Satuan"
      }
    ],
    "rows": [
      {"id": "k", "label": "Konduktivitas padat", "values": {"symbol": "$k$", "value": "12", "unit": "$\\mathrm{W/(m\\,K)}$"}},
      {"id": "h", "label": "Koefisien konveksi", "values": {"symbol": "$h$", "value": "60", "unit": "$\\mathrm{W/(m^2K)}$"}}
    ],
    "sources": [
      {
        "label": "UP 1 MS3103 Sem 1 20252026.pdf, p. 1",
        "url": "https://drive.google.com/file/d/1uoZEBtg_B7RgQiviyGVS5TVTiTfHPuWY/view",
        "note": "Data yang diberikan pada soal.",
        "pages": [
          1
        ]
      }
    ],
    "rowLabel": "Besaran"
  },
  "english": {
    "title": "UP-1 mock · generating-sphere properties",
    "description": "Values used for this problem. Properties and coefficients follow the conditions stated in the question.",
    "columns": [
      {
        "id": "symbol",
        "label": "Symbol"
      },
      {
        "id": "value",
        "label": "Value"
      },
      {
        "id": "unit",
        "label": "Unit"
      }
    ],
    "sources": [
      {
        "label": "UP 1 MS3103 Sem 1 20252026.pdf, p. 1",
        "note": "Values supplied by the question."
      }
    ],
    "rowLabel": "Quantity",
    "rows": [
      {"id": "k", "label": "Solid conductivity"},
      {"id": "h", "label": "Convection coefficient"}
    ]
  }
},
{
  "table": {
    "id": "ht-up1-pipe-data",
    "title": "Mock UP-1 · tanah dan minyak",
    "description": "Nilai yang dipakai pada soal ini. Sifat dan koefisien tetap mengikuti kondisi yang dinyatakan soal.",
    "presentation": "inline",
    "provenance": "problem-data",
    "columns": [
      {
        "id": "symbol",
        "label": "Simbol"
      },
      {
        "id": "value",
        "label": "Nilai"
      },
      {
        "id": "unit",
        "label": "Satuan"
      }
    ],
    "rows": [
      {"id": "k-soil", "label": "Konduktivitas tanah", "values": {"symbol": "$k_g$", "value": "0.750", "unit": "$\\mathrm{W/(m\\,K)}$"}},
      {"id": "rho-oil", "label": "Massa jenis minyak", "values": {"symbol": "$\\rho$", "value": "850", "unit": "$\\mathrm{kg/m^3}$"}},
      {"id": "cp-oil", "label": "Kalor jenis minyak", "values": {"symbol": "$c_p$", "value": "2100", "unit": "$\\mathrm{J/(kg\\,K)}$"}}
    ],
    "sources": [
      {
        "label": "UP1_Perpan_Essay_2024.pdf, p. 1",
        "url": "https://drive.google.com/file/d/1-__nPL9OKePWbNCXRnbbiiZZh-ZpgYDj/view",
        "note": "Data yang diberikan pada soal.",
        "pages": [
          1
        ]
      }
    ],
    "rowLabel": "Besaran"
  },
  "english": {
    "title": "UP-1 mock · soil and oil properties",
    "description": "Values used for this problem. Properties and coefficients follow the conditions stated in the question.",
    "columns": [
      {
        "id": "symbol",
        "label": "Symbol"
      },
      {
        "id": "value",
        "label": "Value"
      },
      {
        "id": "unit",
        "label": "Unit"
      }
    ],
    "sources": [
      {
        "label": "UP1_Perpan_Essay_2024.pdf, p. 1",
        "note": "Values supplied by the question."
      }
    ],
    "rowLabel": "Quantity",
    "rows": [
      {"id": "k-soil", "label": "Soil conductivity"},
      {"id": "rho-oil", "label": "Oil density"},
      {"id": "cp-oil", "label": "Oil heat capacity"}
    ]
  }
},
{
  "table": {
    "id": "ht-up2-sphere-solid-data",
    "title": "Mock UP-2 · sifat padat bola",
    "description": "Nilai yang dipakai pada soal ini. Sifat dan koefisien tetap mengikuti kondisi yang dinyatakan soal.",
    "presentation": "inline",
    "provenance": "problem-data",
    "columns": [
      {
        "id": "symbol",
        "label": "Simbol"
      },
      {
        "id": "value",
        "label": "Nilai"
      },
      {
        "id": "unit",
        "label": "Satuan"
      }
    ],
    "rows": [
      {"id": "rho", "label": "Massa jenis bola", "values": {"symbol": "$\\rho_s$", "value": "7800", "unit": "$\\mathrm{kg/m^3}$"}},
      {"id": "cp", "label": "Kalor jenis bola", "values": {"symbol": "$c_{p,s}$", "value": "480", "unit": "$\\mathrm{J/(kg\\,K)}$"}},
      {"id": "k", "label": "Konduktivitas bola", "values": {"symbol": "$k_s$", "value": "45.0", "unit": "$\\mathrm{W/(m\\,K)}$"}}
    ],
    "sources": [
      {
        "label": "UP2_Perpan_Essay_2024.pdf, p. 1",
        "url": "https://drive.google.com/file/d/1nO0AJk0A_97xeoXEI4ZjU9Ee8H8en3CA/view",
        "note": "Data yang diberikan pada soal.",
        "pages": [
          1
        ]
      }
    ],
    "rowLabel": "Besaran"
  },
  "english": {
    "title": "UP-2 mock · sphere solid properties",
    "description": "Values used for this problem. Properties and coefficients follow the conditions stated in the question.",
    "columns": [
      {
        "id": "symbol",
        "label": "Symbol"
      },
      {
        "id": "value",
        "label": "Value"
      },
      {
        "id": "unit",
        "label": "Unit"
      }
    ],
    "sources": [
      {
        "label": "UP2_Perpan_Essay_2024.pdf, p. 1",
        "note": "Values supplied by the question."
      }
    ],
    "rowLabel": "Quantity",
    "rows": [
      {"id": "rho", "label": "Sphere density"},
      {"id": "cp", "label": "Sphere heat capacity"},
      {"id": "k", "label": "Sphere conductivity"}
    ]
  }
},
{
  "table": {
    "id": "ht-up2-sphere-air-data",
    "title": "Mock UP-2 · sifat udara yang diberikan",
    "description": "Nilai yang dipakai pada soal ini. Sifat dan koefisien tetap mengikuti kondisi yang dinyatakan soal.",
    "presentation": "inline",
    "provenance": "problem-data",
    "columns": [
      {
        "id": "symbol",
        "label": "Simbol"
      },
      {
        "id": "value",
        "label": "Nilai"
      },
      {
        "id": "unit",
        "label": "Satuan"
      }
    ],
    "rows": [
      {"id": "rho", "label": "Massa jenis aliran bebas", "values": {"symbol": "$\\rho_f$", "value": "0.780", "unit": "$\\mathrm{kg/m^3}$"}},
      {"id": "mu", "label": "Viskositas aliran bebas", "values": {"symbol": "$\\mu_\\infty$", "value": "$2.50\\times10^{-5}$", "unit": "$\\mathrm{Pa\\,s}$"}},
      {"id": "k", "label": "Konduktivitas udara", "values": {"symbol": "$k_f$", "value": "0.0360", "unit": "$\\mathrm{W/(m\\,K)}$"}},
      {"id": "pr", "label": "Prandtl udara", "values": {"symbol": "$Pr$", "value": "0.720", "unit": "—"}},
      {"id": "mu-surface", "label": "Viskositas pada permukaan wakil", "values": {"symbol": "$\\mu_s$", "value": "$2.10\\times10^{-5}$", "unit": "$\\mathrm{Pa\\,s}$"}}
    ],
    "sources": [
      {
        "label": "UP2_Perpan_Essay_2024.pdf, p. 1",
        "url": "https://drive.google.com/file/d/1nO0AJk0A_97xeoXEI4ZjU9Ee8H8en3CA/view",
        "note": "Data yang diberikan pada soal.",
        "pages": [
          1
        ]
      }
    ],
    "rowLabel": "Besaran",
    "notes": [
      "Nilai latihan ini dianggap konstan. Tabel A.4 tersedia untuk belajar pencarian sifat, tetapi tidak mengganti masukan mock."
    ]
  },
  "english": {
    "title": "UP-2 mock · supplied air properties",
    "description": "Values used for this problem. Properties and coefficients follow the conditions stated in the question.",
    "columns": [
      {
        "id": "symbol",
        "label": "Symbol"
      },
      {
        "id": "value",
        "label": "Value"
      },
      {
        "id": "unit",
        "label": "Unit"
      }
    ],
    "sources": [
      {
        "label": "UP2_Perpan_Essay_2024.pdf, p. 1",
        "note": "Values supplied by the question."
      }
    ],
    "rowLabel": "Quantity",
    "notes": [
      "These practice inputs are held constant. A.4 is available for learning property lookups, but does not replace the mock’s supplied values."
    ],
    "rows": [
      {"id": "rho", "label": "Free-stream density"},
      {"id": "mu", "label": "Free-stream viscosity"},
      {"id": "k", "label": "Air conductivity"},
      {"id": "pr", "label": "Air Prandtl number"},
      {"id": "mu-surface", "label": "Representative surface viscosity"}
    ]
  }
},
{
  "table": {
    "id": "ht-up2-oil-data",
    "title": "Mock UP-2 · sifat minyak yang diberikan",
    "description": "Nilai yang dipakai pada soal ini. Sifat dan koefisien tetap mengikuti kondisi yang dinyatakan soal.",
    "presentation": "inline",
    "provenance": "problem-data",
    "columns": [
      {
        "id": "symbol",
        "label": "Simbol"
      },
      {
        "id": "value",
        "label": "Nilai"
      },
      {
        "id": "unit",
        "label": "Satuan"
      }
    ],
    "rows": [
      {"id": "mu", "label": "Viskositas minyak", "values": {"symbol": "$\\mu$", "value": "0.0200", "unit": "$\\mathrm{Pa\\,s}$"}},
      {"id": "k", "label": "Konduktivitas minyak", "values": {"symbol": "$k_f$", "value": "0.160", "unit": "$\\mathrm{W/(m\\,K)}$"}},
      {"id": "cp", "label": "Kalor jenis minyak", "values": {"symbol": "$c_p$", "value": "2000", "unit": "$\\mathrm{J/(kg\\,K)}$"}},
      {"id": "pr", "label": "Prandtl minyak", "values": {"symbol": "$Pr$", "value": "250", "unit": "—"}}
    ],
    "sources": [
      {
        "label": "UP2_Perpan_Essay_2024.pdf, p. 1",
        "url": "https://drive.google.com/file/d/1nO0AJk0A_97xeoXEI4ZjU9Ee8H8en3CA/view",
        "note": "Data yang diberikan pada soal.",
        "pages": [
          1
        ]
      }
    ],
    "rowLabel": "Besaran",
    "notes": [
      "Nilai ini menyatakan minyak model pada latihan, bukan satu baris tabel minyak mesin A.5."
    ]
  },
  "english": {
    "title": "UP-2 mock · supplied oil properties",
    "description": "Values used for this problem. Properties and coefficients follow the conditions stated in the question.",
    "columns": [
      {
        "id": "symbol",
        "label": "Symbol"
      },
      {
        "id": "value",
        "label": "Value"
      },
      {
        "id": "unit",
        "label": "Unit"
      }
    ],
    "sources": [
      {
        "label": "UP2_Perpan_Essay_2024.pdf, p. 1",
        "note": "Values supplied by the question."
      }
    ],
    "rowLabel": "Quantity",
    "notes": [
      "These values define the practice oil model, not a row from the A.5 engine-oil table."
    ],
    "rows": [
      {"id": "mu", "label": "Oil viscosity"},
      {"id": "k", "label": "Oil conductivity"},
      {"id": "cp", "label": "Oil heat capacity"},
      {"id": "pr", "label": "Oil Prandtl number"}
    ]
  }
},
{
  "table": {
    "id": "ht-up3-vertical-air-data",
    "title": "Mock UP-3 · udara pelat vertikal",
    "description": "Nilai yang dipakai pada soal ini. Sifat dan koefisien tetap mengikuti kondisi yang dinyatakan soal.",
    "presentation": "inline",
    "provenance": "problem-data",
    "columns": [
      {
        "id": "symbol",
        "label": "Simbol"
      },
      {
        "id": "value",
        "label": "Nilai"
      },
      {
        "id": "unit",
        "label": "Satuan"
      }
    ],
    "rows": [
      {"id": "k", "label": "Konduktivitas udara", "values": {"symbol": "$k$", "value": "0.0273", "unit": "$\\mathrm{W/(m\\,K)}$"}},
      {"id": "nu", "label": "Viskositas kinematik", "values": {"symbol": "$\\nu$", "value": "$1.70\\times10^{-5}$", "unit": "$\\mathrm{m^2/s}$"}},
      {"id": "alpha", "label": "Difusivitas termal", "values": {"symbol": "$\\alpha$", "value": "$2.40\\times10^{-5}$", "unit": "$\\mathrm{m^2/s}$"}},
      {"id": "beta", "label": "Koefisien muai volumetrik", "values": {"symbol": "$\\beta$", "value": "$1/313.15$", "unit": "$\\mathrm{K^{-1}}$"}},
      {"id": "gravity", "label": "Percepatan gravitasi", "values": {"symbol": "$g$", "value": "9.81", "unit": "$\\mathrm{m/s^2}$"}}
    ],
    "sources": [
      {
        "label": "Data latihan · Pelat vertikal dan batas laminar",
        "url": "https://perpan.tutor.adihnursyam.com/?mock=up3-essay-a&mode=study&question=up3-es01",
        "note": "Data latihan pada bagian GIVEN DATA; bukan tabel sifat buku."
      }
    ],
    "rowLabel": "Besaran",
    "notes": [
      "Sifat yang dibulatkan mengikuti data mock. Jangan menyebutnya hasil interpolasi tepat A.4."
    ]
  },
  "english": {
    "title": "UP-3 mock · vertical-plate air",
    "description": "Values used for this problem. Properties and coefficients follow the conditions stated in the question.",
    "columns": [
      {
        "id": "symbol",
        "label": "Symbol"
      },
      {
        "id": "value",
        "label": "Value"
      },
      {
        "id": "unit",
        "label": "Unit"
      }
    ],
    "sources": [
      {
        "label": "Practice inputs · Vertical plate and the laminar limit",
        "note": "Practice inputs in GIVEN DATA; not a book property table."
      }
    ],
    "rowLabel": "Quantity",
    "notes": [
      "Rounded properties follow the mock’s supplied data. They are not an exact A.4 interpolation."
    ],
    "rows": [
      {"id": "k", "label": "Air conductivity"},
      {"id": "nu", "label": "Kinematic viscosity"},
      {"id": "alpha", "label": "Thermal diffusivity"},
      {"id": "beta", "label": "Volumetric expansion coefficient"},
      {"id": "gravity", "label": "Gravitational acceleration"}
    ]
  }
},
{
  "table": {
    "id": "ht-up3-horizontal-air-data",
    "title": "Mock UP-3 · udara pelat mendatar",
    "description": "Nilai yang dipakai pada soal ini. Sifat dan koefisien tetap mengikuti kondisi yang dinyatakan soal.",
    "presentation": "inline",
    "provenance": "problem-data",
    "columns": [
      {
        "id": "symbol",
        "label": "Simbol"
      },
      {
        "id": "value",
        "label": "Nilai"
      },
      {
        "id": "unit",
        "label": "Satuan"
      }
    ],
    "rows": [
      {"id": "k", "label": "Konduktivitas udara", "values": {"symbol": "$k$", "value": "0.0280", "unit": "$\\mathrm{W/(m\\,K)}$"}},
      {"id": "nu", "label": "Viskositas kinematik", "values": {"symbol": "$\\nu$", "value": "$1.81\\times10^{-5}$", "unit": "$\\mathrm{m^2/s}$"}},
      {"id": "alpha", "label": "Difusivitas termal", "values": {"symbol": "$\\alpha$", "value": "$2.56\\times10^{-5}$", "unit": "$\\mathrm{m^2/s}$"}},
      {"id": "beta", "label": "Koefisien muai volumetrik", "values": {"symbol": "$\\beta$", "value": "$1/323.15$", "unit": "$\\mathrm{K^{-1}}$"}},
      {"id": "gravity", "label": "Percepatan gravitasi", "values": {"symbol": "$g$", "value": "9.81", "unit": "$\\mathrm{m/s^2}$"}}
    ],
    "sources": [
      {
        "label": "Data latihan · Dua muka pelat horizontal",
        "url": "https://perpan.tutor.adihnursyam.com/?mock=up3-essay-c&mode=study&question=up3-es02",
        "note": "Data latihan pada bagian GIVEN DATA; bukan tabel sifat buku."
      }
    ],
    "rowLabel": "Besaran",
    "notes": [
      "Sifat yang dibulatkan mengikuti data mock. Jangan menyebutnya hasil interpolasi tepat A.4."
    ]
  },
  "english": {
    "title": "UP-3 mock · horizontal-plate air",
    "description": "Values used for this problem. Properties and coefficients follow the conditions stated in the question.",
    "columns": [
      {
        "id": "symbol",
        "label": "Symbol"
      },
      {
        "id": "value",
        "label": "Value"
      },
      {
        "id": "unit",
        "label": "Unit"
      }
    ],
    "sources": [
      {
        "label": "Practice inputs · Two faces of a horizontal plate",
        "note": "Practice inputs in GIVEN DATA; not a book property table."
      }
    ],
    "rowLabel": "Quantity",
    "notes": [
      "Rounded properties follow the mock’s supplied data. They are not an exact A.4 interpolation."
    ],
    "rows": [
      {"id": "k", "label": "Air conductivity"},
      {"id": "nu", "label": "Kinematic viscosity"},
      {"id": "alpha", "label": "Thermal diffusivity"},
      {"id": "beta", "label": "Volumetric expansion coefficient"},
      {"id": "gravity", "label": "Gravitational acceleration"}
    ]
  }
},
{
  "table": {
    "id": "ht-up3-boiling-water-data",
    "title": "Mock UP-3 · air jenuh 100 °C",
    "description": "Nilai yang dipakai pada soal ini. Sifat dan koefisien tetap mengikuti kondisi yang dinyatakan soal.",
    "presentation": "inline",
    "provenance": "problem-data",
    "columns": [
      {
        "id": "symbol",
        "label": "Simbol"
      },
      {
        "id": "value",
        "label": "Nilai"
      },
      {
        "id": "unit",
        "label": "Satuan"
      }
    ],
    "rows": [
      {"id": "rho-liquid", "label": "Massa jenis cair jenuh", "values": {"symbol": "$\\rho_l$", "value": "957.9", "unit": "$\\mathrm{kg/m^3}$"}},
      {"id": "rho-vapor", "label": "Massa jenis uap jenuh", "values": {"symbol": "$\\rho_v$", "value": "0.5956", "unit": "$\\mathrm{kg/m^3}$"}},
      {"id": "mu-liquid", "label": "Viskositas cair", "values": {"symbol": "$\\mu_l$", "value": "$2.79\\times10^{-4}$", "unit": "$\\mathrm{Pa\\,s}$"}},
      {"id": "cp-liquid", "label": "Kalor jenis cair", "values": {"symbol": "$c_{p,l}$", "value": "4217", "unit": "$\\mathrm{J/(kg\\,K)}$"}},
      {"id": "pr-liquid", "label": "Prandtl cair", "values": {"symbol": "$Pr_l$", "value": "1.76", "unit": "—"}},
      {"id": "hfg", "label": "Kalor laten", "values": {"symbol": "$h_{fg}$", "value": "2257000", "unit": "$\\mathrm{J/kg}$"}},
      {"id": "surface-tension", "label": "Tegangan permukaan", "values": {"symbol": "$\\sigma$", "value": "0.0589", "unit": "$\\mathrm{N/m}$"}}
    ],
    "sources": [
      {
        "label": "Data latihan · Pendidihan nukleat dan fluks kritis",
        "url": "https://perpan.tutor.adihnursyam.com/?mock=up3-essay-b&mode=study&question=up3-es03",
        "note": "Data latihan pada bagian GIVEN DATA; bukan tabel sifat buku."
      },
      {
        "label": "Data latihan · Menentukan suhu pemanas dari daya",
        "url": "https://perpan.tutor.adihnursyam.com/?mock=up3-essay-d&mode=study&question=up3-es04",
        "note": "Data latihan pada bagian GIVEN DATA; bukan tabel sifat buku."
      },
      {
        "label": "Incropera dkk. · Fundamentals of Heat and Mass Transfer, edisi 7",
        "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
        "note": "A.6 pada 373.15 K sebagai pembanding konversi dan pembulatan, bukan angka massa jenis yang dicetak.",
        "pages": [
          1029
        ]
      }
    ],
    "rowLabel": "Besaran",
    "notes": [
      "Data latihan es03 dan es04. Konversi A.6 pada 373.15 K mendukung nilai ini; massa jenis membulatkan kebalikan volume jenis. Angka soal tetap dipakai."
    ]
  },
  "english": {
    "title": "UP-3 mock · saturated water at 100 °C",
    "description": "Values used for this problem. Properties and coefficients follow the conditions stated in the question.",
    "columns": [
      {
        "id": "symbol",
        "label": "Symbol"
      },
      {
        "id": "value",
        "label": "Value"
      },
      {
        "id": "unit",
        "label": "Unit"
      }
    ],
    "sources": [
      {
        "label": "Practice inputs · Nucleate boiling and critical heat flux",
        "note": "Practice inputs in GIVEN DATA; not a book property table."
      },
      {
        "label": "Practice inputs · Find heater temperature from power",
        "note": "Practice inputs in GIVEN DATA; not a book property table."
      },
      {
        "label": "Incropera et al. · Fundamentals of Heat and Mass Transfer, 7th edition",
        "note": "A.6 at 373.15 K supports the conversion and rounding comparison; the densities are not printed columns."
      }
    ],
    "rowLabel": "Quantity",
    "notes": [
      "Practice data for es03 and es04. A.6 at 373.15 K supports these values after conversion; densities round the reciprocals of specific volumes. The supplied inputs are retained."
    ],
    "rows": [
      {"id": "rho-liquid", "label": "Saturated-liquid density"},
      {"id": "rho-vapor", "label": "Saturated-vapor density"},
      {"id": "mu-liquid", "label": "Liquid viscosity"},
      {"id": "cp-liquid", "label": "Liquid heat capacity"},
      {"id": "pr-liquid", "label": "Liquid Prandtl number"},
      {"id": "hfg", "label": "Latent heat"},
      {"id": "surface-tension", "label": "Surface tension"}
    ]
  }
},
{
  "table": {
    "id": "ht-up3-boiling-coefficients",
    "title": "Mock UP-3 · koefisien pendidihan",
    "description": "Nilai yang dipakai pada soal ini. Sifat dan koefisien tetap mengikuti kondisi yang dinyatakan soal.",
    "presentation": "inline",
    "provenance": "problem-data",
    "columns": [
      {
        "id": "symbol",
        "label": "Simbol"
      },
      {
        "id": "value",
        "label": "Nilai"
      },
      {
        "id": "unit",
        "label": "Satuan"
      }
    ],
    "rows": [
      {"id": "csf", "label": "Pasangan air–tembaga dipoles", "values": {"symbol": "$C_{s,f}$", "value": "0.0128", "unit": "—"}},
      {"id": "n", "label": "Eksponen Prandtl", "values": {"symbol": "$n$", "value": "1", "unit": "—"}},
      {"id": "c-chf", "label": "Koefisien fluks kritis", "values": {"symbol": "$C_{CHF}$", "value": "0.149", "unit": "—"}},
      {"id": "gravity", "label": "Percepatan gravitasi", "values": {"symbol": "$g$", "value": "9.81", "unit": "$\\mathrm{m/s^2}$"}}
    ],
    "sources": [
      {
        "label": "Data latihan · Pendidihan nukleat dan fluks kritis",
        "url": "https://perpan.tutor.adihnursyam.com/?mock=up3-essay-b&mode=study&question=up3-es03",
        "note": "Data latihan pada bagian GIVEN DATA; bukan tabel sifat buku."
      },
      {
        "label": "Data latihan · Menentukan suhu pemanas dari daya",
        "url": "https://perpan.tutor.adihnursyam.com/?mock=up3-essay-d&mode=study&question=up3-es04",
        "note": "Data latihan pada bagian GIVEN DATA; bukan tabel sifat buku."
      }
    ],
    "rowLabel": "Besaran",
    "notes": [
      "$C_{s,f}$ dan $n$ cocok dengan pasangan air–tembaga dipoles pada Tabel 10.1. $C_{CHF}$ dan g mengikuti data latihan."
    ]
  },
  "english": {
    "title": "UP-3 mock · boiling coefficients",
    "description": "Values used for this problem. Properties and coefficients follow the conditions stated in the question.",
    "columns": [
      {
        "id": "symbol",
        "label": "Symbol"
      },
      {
        "id": "value",
        "label": "Value"
      },
      {
        "id": "unit",
        "label": "Unit"
      }
    ],
    "sources": [
      {
        "label": "Practice inputs · Nucleate boiling and critical heat flux",
        "note": "Practice inputs in GIVEN DATA; not a book property table."
      },
      {
        "label": "Practice inputs · Find heater temperature from power",
        "note": "Practice inputs in GIVEN DATA; not a book property table."
      }
    ],
    "rowLabel": "Quantity",
    "notes": [
      "$C_{s,f}$ and $n$ match the water–polished copper pair in Table 10.1. $C_{CHF}$ and g follow the practice inputs."
    ],
    "rows": [
      {"id": "csf", "label": "Water–polished copper pair"},
      {"id": "n", "label": "Prandtl exponent"},
      {"id": "c-chf", "label": "Critical-flux coefficient"},
      {"id": "gravity", "label": "Gravitational acceleration"}
    ]
  }
},
{
  "table": {
    "id": "ht-up3-vertical-condensation-data",
    "title": "Mock UP-3 · kondensasi pelat",
    "description": "Nilai yang dipakai pada soal ini. Sifat dan koefisien tetap mengikuti kondisi yang dinyatakan soal.",
    "presentation": "inline",
    "provenance": "problem-data",
    "columns": [
      {
        "id": "symbol",
        "label": "Simbol"
      },
      {
        "id": "value",
        "label": "Nilai"
      },
      {
        "id": "unit",
        "label": "Satuan"
      }
    ],
    "rows": [
      {"id": "rho-liquid", "label": "Massa jenis cair", "values": {"symbol": "$\\rho_l$", "value": "962", "unit": "$\\mathrm{kg/m^3}$"}},
      {"id": "rho-vapor", "label": "Massa jenis uap", "values": {"symbol": "$\\rho_v$", "value": "0.598", "unit": "$\\mathrm{kg/m^3}$"}},
      {"id": "mu", "label": "Viskositas cair", "values": {"symbol": "$\\mu_l$", "value": "0.000286", "unit": "$\\mathrm{Pa\\,s}$"}},
      {"id": "k", "label": "Konduktivitas cair", "values": {"symbol": "$k_l$", "value": "0.68", "unit": "$\\mathrm{W/(m\\,K)}$"}},
      {"id": "cp", "label": "Kalor jenis cair", "values": {"symbol": "$c_{p,l}$", "value": "4215", "unit": "$\\mathrm{J/(kg\\,K)}$"}},
      {"id": "hfg", "label": "Kalor laten", "values": {"symbol": "$h_{fg}$", "value": "2257000", "unit": "$\\mathrm{J/kg}$"}},
      {"id": "gravity", "label": "Percepatan gravitasi", "values": {"symbol": "$g$", "value": "9.81", "unit": "$\\mathrm{m/s^2}$"}}
    ],
    "sources": [
      {
        "label": "Data latihan · Pelat kondensor dan batas film tanpa gelombang",
        "url": "https://perpan.tutor.adihnursyam.com/?mock=up3-essay-b&mode=study&question=up3-es05",
        "note": "Data latihan pada bagian GIVEN DATA; bukan tabel sifat buku."
      }
    ],
    "rowLabel": "Besaran",
    "notes": [
      "Sifat film dan uap ini diberikan untuk latihan. Himpunannya tidak sama dengan satu baris tabel A.6."
    ]
  },
  "english": {
    "title": "UP-3 mock · plate condensation",
    "description": "Values used for this problem. Properties and coefficients follow the conditions stated in the question.",
    "columns": [
      {
        "id": "symbol",
        "label": "Symbol"
      },
      {
        "id": "value",
        "label": "Value"
      },
      {
        "id": "unit",
        "label": "Unit"
      }
    ],
    "sources": [
      {
        "label": "Practice inputs · Condensing plate and the waveless-film limit",
        "note": "Practice inputs in GIVEN DATA; not a book property table."
      }
    ],
    "rowLabel": "Quantity",
    "notes": [
      "These film and vapor properties are supplied for practice. The set does not equal a single A.6 row."
    ],
    "rows": [
      {"id": "rho-liquid", "label": "Liquid density"},
      {"id": "rho-vapor", "label": "Vapor density"},
      {"id": "mu", "label": "Liquid viscosity"},
      {"id": "k", "label": "Liquid conductivity"},
      {"id": "cp", "label": "Liquid heat capacity"},
      {"id": "hfg", "label": "Latent heat"},
      {"id": "gravity", "label": "Gravitational acceleration"}
    ]
  }
},
{
  "table": {
    "id": "ht-up3-tube-condensation-data",
    "title": "Mock UP-3 · kondensasi pipa",
    "description": "Nilai yang dipakai pada soal ini. Sifat dan koefisien tetap mengikuti kondisi yang dinyatakan soal.",
    "presentation": "inline",
    "provenance": "problem-data",
    "columns": [
      {
        "id": "symbol",
        "label": "Simbol"
      },
      {
        "id": "value",
        "label": "Nilai"
      },
      {
        "id": "unit",
        "label": "Satuan"
      }
    ],
    "rows": [
      {"id": "rho-liquid", "label": "Massa jenis cair", "values": {"symbol": "$\\rho_l$", "value": "965.3", "unit": "$\\mathrm{kg/m^3}$"}},
      {"id": "rho-vapor", "label": "Massa jenis uap", "values": {"symbol": "$\\rho_v$", "value": "0.598", "unit": "$\\mathrm{kg/m^3}$"}},
      {"id": "mu", "label": "Viskositas cair", "values": {"symbol": "$\\mu_l$", "value": "0.000315", "unit": "$\\mathrm{Pa\\,s}$"}},
      {"id": "k", "label": "Konduktivitas cair", "values": {"symbol": "$k_l$", "value": "0.677", "unit": "$\\mathrm{W/(m\\,K)}$"}},
      {"id": "cp", "label": "Kalor jenis cair", "values": {"symbol": "$c_{p,l}$", "value": "4205", "unit": "$\\mathrm{J/(kg\\,K)}$"}},
      {"id": "hfg", "label": "Kalor laten", "values": {"symbol": "$h_{fg}$", "value": "2257000", "unit": "$\\mathrm{J/kg}$"}},
      {"id": "gravity", "label": "Percepatan gravitasi", "values": {"symbol": "$g$", "value": "9.81", "unit": "$\\mathrm{m/s^2}$"}}
    ],
    "sources": [
      {
        "label": "Data latihan · Menyusun ulang pipa kondensor",
        "url": "https://perpan.tutor.adihnursyam.com/?mock=up3-essay-d&mode=study&question=up3-es06",
        "note": "Data latihan pada bagian GIVEN DATA; bukan tabel sifat buku."
      }
    ],
    "rowLabel": "Besaran",
    "notes": [
      "Sifat film dan uap ini diberikan untuk latihan. Himpunannya tidak sama dengan satu baris tabel A.6."
    ]
  },
  "english": {
    "title": "UP-3 mock · tube condensation",
    "description": "Values used for this problem. Properties and coefficients follow the conditions stated in the question.",
    "columns": [
      {
        "id": "symbol",
        "label": "Symbol"
      },
      {
        "id": "value",
        "label": "Value"
      },
      {
        "id": "unit",
        "label": "Unit"
      }
    ],
    "sources": [
      {
        "label": "Practice inputs · Rearrange condenser tubes",
        "note": "Practice inputs in GIVEN DATA; not a book property table."
      }
    ],
    "rowLabel": "Quantity",
    "notes": [
      "These film and vapor properties are supplied for practice. The set does not equal a single A.6 row."
    ],
    "rows": [
      {"id": "rho-liquid", "label": "Liquid density"},
      {"id": "rho-vapor", "label": "Vapor density"},
      {"id": "mu", "label": "Liquid viscosity"},
      {"id": "k", "label": "Liquid conductivity"},
      {"id": "cp", "label": "Liquid heat capacity"},
      {"id": "hfg", "label": "Latent heat"},
      {"id": "gravity", "label": "Gravitational acceleration"}
    ]
  }
},
{
  "table": {
    "id": "ht-up3-hx-a-data",
    "title": "Mock UP-3 · penukar kalor dengan kerak",
    "description": "Nilai yang dipakai pada soal ini. Sifat dan koefisien tetap mengikuti kondisi yang dinyatakan soal.",
    "presentation": "inline",
    "provenance": "problem-data",
    "columns": [
      {
        "id": "symbol",
        "label": "Simbol"
      },
      {
        "id": "value",
        "label": "Nilai"
      },
      {
        "id": "unit",
        "label": "Satuan"
      }
    ],
    "rows": [
      {"id": "cp-hot", "label": "Kalor jenis aliran panas", "values": {"symbol": "$c_{p,h}$", "value": "2200", "unit": "$\\mathrm{J/(kg\\,K)}$"}},
      {"id": "cp-cold", "label": "Kalor jenis aliran dingin", "values": {"symbol": "$c_{p,c}$", "value": "4180", "unit": "$\\mathrm{J/(kg\\,K)}$"}},
      {"id": "hh", "label": "Koefisien sisi panas", "values": {"symbol": "$h_h$", "value": "500", "unit": "$\\mathrm{W/(m^2K)}$"}},
      {"id": "hc", "label": "Koefisien sisi dingin", "values": {"symbol": "$h_c$", "value": "1600", "unit": "$\\mathrm{W/(m^2K)}$"}},
      {"id": "k-wall", "label": "Konduktivitas dinding", "values": {"symbol": "$k_w$", "value": "16", "unit": "$\\mathrm{W/(m\\,K)}$"}},
      {"id": "rf-hot", "label": "Tahanan kerak sisi panas", "values": {"symbol": "$R_{f,h}^{\\prime\\prime}$", "value": "0.0002", "unit": "$\\mathrm{m^2K/W}$"}},
      {"id": "rf-cold", "label": "Tahanan kerak sisi dingin", "values": {"symbol": "$R_{f,c}^{\\prime\\prime}$", "value": "0.0001", "unit": "$\\mathrm{m^2K/W}$"}}
    ],
    "sources": [
      {
        "label": "Data latihan · Luas penukar kalor dengan tahanan kerak",
        "url": "https://perpan.tutor.adihnursyam.com/?mock=up3-essay-a&mode=study&question=up3-es07",
        "note": "Data latihan pada bagian GIVEN DATA; bukan tabel sifat buku."
      }
    ],
    "rowLabel": "Besaran"
  },
  "english": {
    "title": "UP-3 mock · fouled heat exchanger",
    "description": "Values used for this problem. Properties and coefficients follow the conditions stated in the question.",
    "columns": [
      {
        "id": "symbol",
        "label": "Symbol"
      },
      {
        "id": "value",
        "label": "Value"
      },
      {
        "id": "unit",
        "label": "Unit"
      }
    ],
    "sources": [
      {
        "label": "Practice inputs · Size an exchanger with fouling",
        "note": "Practice inputs in GIVEN DATA; not a book property table."
      }
    ],
    "rowLabel": "Quantity",
    "rows": [
      {"id": "cp-hot", "label": "Hot-stream heat capacity"},
      {"id": "cp-cold", "label": "Cold-stream heat capacity"},
      {"id": "hh", "label": "Hot-side coefficient"},
      {"id": "hc", "label": "Cold-side coefficient"},
      {"id": "k-wall", "label": "Wall conductivity"},
      {"id": "rf-hot", "label": "Hot-side fouling resistance"},
      {"id": "rf-cold", "label": "Cold-side fouling resistance"}
    ]
  }
},
{
  "table": {
    "id": "ht-up3-hx-b-data",
    "title": "Mock UP-3 · sifat untuk efektivitas–NTU",
    "description": "Nilai yang dipakai pada soal ini. Sifat dan koefisien tetap mengikuti kondisi yang dinyatakan soal.",
    "presentation": "inline",
    "provenance": "problem-data",
    "columns": [
      {
        "id": "symbol",
        "label": "Simbol"
      },
      {
        "id": "value",
        "label": "Nilai"
      },
      {
        "id": "unit",
        "label": "Satuan"
      }
    ],
    "rows": [
      {"id": "cp-hot", "label": "Kalor jenis air panas", "values": {"symbol": "$c_{p,h}$", "value": "4180", "unit": "$\\mathrm{J/(kg\\,K)}$"}},
      {"id": "cp-cold", "label": "Kalor jenis minyak", "values": {"symbol": "$c_{p,c}$", "value": "2100", "unit": "$\\mathrm{J/(kg\\,K)}$"}},
      {"id": "u", "label": "Koefisien menyeluruh", "values": {"symbol": "$U$", "value": "480", "unit": "$\\mathrm{W/(m^2K)}$"}}
    ],
    "sources": [
      {
        "label": "Data latihan · Menilai alat yang sudah ada dengan NTU",
        "url": "https://perpan.tutor.adihnursyam.com/?mock=up3-essay-c&mode=study&question=up3-es08",
        "note": "Data latihan pada bagian GIVEN DATA; bukan tabel sifat buku."
      }
    ],
    "rowLabel": "Besaran"
  },
  "english": {
    "title": "UP-3 mock · effectiveness–NTU properties",
    "description": "Values used for this problem. Properties and coefficients follow the conditions stated in the question.",
    "columns": [
      {
        "id": "symbol",
        "label": "Symbol"
      },
      {
        "id": "value",
        "label": "Value"
      },
      {
        "id": "unit",
        "label": "Unit"
      }
    ],
    "sources": [
      {
        "label": "Practice inputs · Rate an existing exchanger with NTU",
        "note": "Practice inputs in GIVEN DATA; not a book property table."
      }
    ],
    "rowLabel": "Quantity",
    "rows": [
      {"id": "cp-hot", "label": "Hot-water heat capacity"},
      {"id": "cp-cold", "label": "Oil heat capacity"},
      {"id": "u", "label": "Overall coefficient"}
    ]
  }
},
{
  "table": {
    "id": "ht-up4-radiation-data",
    "title": "Mock UAS A · sifat permukaan",
    "description": "Nilai yang dipakai pada soal ini. Sifat dan koefisien tetap mengikuti kondisi yang dinyatakan soal.",
    "presentation": "inline",
    "provenance": "problem-data",
    "columns": [
      {
        "id": "symbol",
        "label": "Simbol"
      },
      {
        "id": "value",
        "label": "Nilai"
      },
      {
        "id": "unit",
        "label": "Satuan"
      }
    ],
    "rows": [
      {"id": "epsilon1", "label": "Emisivitas pipa", "values": {"symbol": "$\\varepsilon_1$", "value": "0.75", "unit": "—"}},
      {"id": "epsilon2", "label": "Emisivitas pelindung awal", "values": {"symbol": "$\\varepsilon_2$", "value": "0.12", "unit": "—"}},
      {"id": "epsilon2-new", "label": "Emisivitas pelindung pembanding", "values": {"symbol": "$\\varepsilon_{2,\\mathrm{baru}}$", "value": "0.80", "unit": "—"}}
    ],
    "sources": [
      {
        "label": "Data latihan · Mock-up A · Radiasi pipa dan selubung",
        "url": "https://perpan.tutor.adihnursyam.com/?mock=ht-mock-up4-a&mode=study&question=ht-up4-a-q1",
        "note": "Data latihan pada bagian GIVEN DATA; bukan tabel sifat buku."
      }
    ],
    "rowLabel": "Besaran"
  },
  "english": {
    "title": "UAS A mock · surface properties",
    "description": "Values used for this problem. Properties and coefficients follow the conditions stated in the question.",
    "columns": [
      {
        "id": "symbol",
        "label": "Symbol"
      },
      {
        "id": "value",
        "label": "Value"
      },
      {
        "id": "unit",
        "label": "Unit"
      }
    ],
    "sources": [
      {
        "label": "Practice inputs · Mock A · Pipe and shield radiation",
        "note": "Practice inputs in GIVEN DATA; not a book property table."
      }
    ],
    "rowLabel": "Quantity",
    "rows": [
      {"id": "epsilon1", "label": "Tube emissivity"},
      {"id": "epsilon2", "label": "Initial shield emissivity"},
      {"id": "epsilon2-new", "label": "Comparison shield emissivity"}
    ]
  }
},
{
  "table": {
    "id": "ht-up4-diffusion-data",
    "title": "Mock UAS A · difusi dan pasangan erfc",
    "description": "Nilai yang dipakai pada soal ini. Sifat dan koefisien tetap mengikuti kondisi yang dinyatakan soal.",
    "presentation": "inline",
    "provenance": "problem-data",
    "columns": [
      {
        "id": "symbol",
        "label": "Simbol"
      },
      {
        "id": "value",
        "label": "Nilai"
      },
      {
        "id": "unit",
        "label": "Satuan"
      }
    ],
    "rows": [
      {"id": "diffusivity", "label": "Difusivitas karbon", "values": {"symbol": "$D$", "value": "$1.20\\times10^{-11}$", "unit": "$\\mathrm{m^2/s}$"}},
      {"id": "eta", "label": "Argumen yang diberikan", "values": {"symbol": "$\\eta$", "value": "0.81342", "unit": "—"}},
      {"id": "erfc", "label": "Nilai fungsi yang diberikan", "values": {"symbol": "$\\operatorname{erfc}(0.81342)$", "value": "0.25000", "unit": "—"}}
    ],
    "sources": [
      {
        "label": "Data latihan · Mock-up A · Lama karburisasi baja",
        "url": "https://perpan.tutor.adihnursyam.com/?mock=ht-mock-up4-a&mode=study&question=ht-up4-a-q2",
        "note": "Data latihan pada bagian GIVEN DATA; bukan tabel sifat buku."
      }
    ],
    "rowLabel": "Besaran",
    "notes": [
      "Pasangan erfc ini diberikan oleh mock. B.2 tidak mencetak baris 0.81342; jangan menganggapnya kutipan buku."
    ]
  },
  "english": {
    "title": "UAS A mock · diffusivity and supplied erfc pair",
    "description": "Values used for this problem. Properties and coefficients follow the conditions stated in the question.",
    "columns": [
      {
        "id": "symbol",
        "label": "Symbol"
      },
      {
        "id": "value",
        "label": "Value"
      },
      {
        "id": "unit",
        "label": "Unit"
      }
    ],
    "sources": [
      {
        "label": "Practice inputs · Mock A · Steel carburizing time",
        "note": "Practice inputs in GIVEN DATA; not a book property table."
      }
    ],
    "rowLabel": "Quantity",
    "notes": [
      "This erfc pair is supplied by the mock. B.2 has no row at 0.81342; it is not a book-table quote."
    ],
    "rows": [
      {"id": "diffusivity", "label": "Carbon diffusivity"},
      {"id": "eta", "label": "Supplied argument"},
      {"id": "erfc", "label": "Supplied function value"}
    ]
  }
},
{
  "table": {
    "id": "ht-up4-enclosure-data",
    "title": "Mock UAS B · sifat permukaan",
    "description": "Nilai yang dipakai pada soal ini. Sifat dan koefisien tetap mengikuti kondisi yang dinyatakan soal.",
    "presentation": "inline",
    "provenance": "problem-data",
    "columns": [
      {
        "id": "symbol",
        "label": "Simbol"
      },
      {
        "id": "value",
        "label": "Nilai"
      },
      {
        "id": "unit",
        "label": "Satuan"
      }
    ],
    "rows": [
      {"id": "epsilon-source", "label": "Emisivitas sumber", "values": {"symbol": "$\\varepsilon_1$", "value": "0.90", "unit": "—"}},
      {"id": "epsilon-opening", "label": "Emisivitas bukaan efektif", "values": {"symbol": "$\\varepsilon_2$", "value": "1", "unit": "—"}},
      {"id": "rho-wall", "label": "Reflektivitas dinding dingin", "values": {"symbol": "$\\rho_w$", "value": "0.95", "unit": "—"}},
      {"id": "epsilon-wall", "label": "Emisivitas dinding dingin", "values": {"symbol": "$\\varepsilon_w$", "value": "0.05", "unit": "—"}}
    ],
    "sources": [
      {
        "label": "Data latihan · Mock-up B · Radiasi sumber, dinding, dan bukaan",
        "url": "https://perpan.tutor.adihnursyam.com/?mock=ht-mock-up4-b&mode=study&question=ht-up4-b-q1",
        "note": "Data latihan pada bagian GIVEN DATA; bukan tabel sifat buku."
      }
    ],
    "rowLabel": "Besaran"
  },
  "english": {
    "title": "UAS B mock · surface properties",
    "description": "Values used for this problem. Properties and coefficients follow the conditions stated in the question.",
    "columns": [
      {
        "id": "symbol",
        "label": "Symbol"
      },
      {
        "id": "value",
        "label": "Value"
      },
      {
        "id": "unit",
        "label": "Unit"
      }
    ],
    "sources": [
      {
        "label": "Practice inputs · Mock B · Source, wall, and opening radiation",
        "note": "Practice inputs in GIVEN DATA; not a book property table."
      }
    ],
    "rowLabel": "Quantity",
    "rows": [
      {"id": "epsilon-source", "label": "Source emissivity"},
      {"id": "epsilon-opening", "label": "Effective opening emissivity"},
      {"id": "rho-wall", "label": "Cooled-wall reflectivity"},
      {"id": "epsilon-wall", "label": "Cooled-wall emissivity"}
    ]
  }
},
{
  "table": {
    "id": "ht-up4-reaction-data",
    "title": "Mock UAS B · difusi dan reaksi",
    "description": "Nilai yang dipakai pada soal ini. Sifat dan koefisien tetap mengikuti kondisi yang dinyatakan soal.",
    "presentation": "inline",
    "provenance": "problem-data",
    "columns": [
      {
        "id": "symbol",
        "label": "Simbol"
      },
      {
        "id": "value",
        "label": "Nilai"
      },
      {
        "id": "unit",
        "label": "Satuan"
      }
    ],
    "rows": [
      {"id": "diffusivity", "label": "Difusivitas", "values": {"symbol": "$D_{AB}$", "value": "$1.80\\times10^{-5}$", "unit": "$\\mathrm{m^2/s}$"}},
      {"id": "ks", "label": "Koefisien reaksi awal", "values": {"symbol": "$k_s$", "value": "0.0180", "unit": "$\\mathrm{m/s}$"}},
      {"id": "ks-new", "label": "Koefisien reaksi setelah katalis", "values": {"symbol": "$k_{s,\\mathrm{baru}}$", "value": "0.0360", "unit": "$\\mathrm{m/s}$"}}
    ],
    "sources": [
      {
        "label": "Data latihan · Mock-up B · Difusi dan reaksi permukaan",
        "url": "https://perpan.tutor.adihnursyam.com/?mock=ht-mock-up4-b&mode=study&question=ht-up4-b-q2",
        "note": "Data latihan pada bagian GIVEN DATA; bukan tabel sifat buku."
      }
    ],
    "rowLabel": "Besaran"
  },
  "english": {
    "title": "UAS B mock · diffusion and reaction",
    "description": "Values used for this problem. Properties and coefficients follow the conditions stated in the question.",
    "columns": [
      {
        "id": "symbol",
        "label": "Symbol"
      },
      {
        "id": "value",
        "label": "Value"
      },
      {
        "id": "unit",
        "label": "Unit"
      }
    ],
    "sources": [
      {
        "label": "Practice inputs · Mock B · Diffusion and surface reaction",
        "note": "Practice inputs in GIVEN DATA; not a book property table."
      }
    ],
    "rowLabel": "Quantity",
    "rows": [
      {"id": "diffusivity", "label": "Diffusivity"},
      {"id": "ks", "label": "Initial reaction coefficient"},
      {"id": "ks-new", "label": "Reaction coefficient after catalyst"}
    ]
  }
},
{
  "table": {
    "id": "ht-metals-300k",
    "title": "Logam pada 300 K · cuplikan A.1",
    "description": "Enam bahan dan empat sifat pada 300 K. Titik lebur serta kolom suhu lain tidak disalin.",
    "presentation": "inline",
    "provenance": "source-excerpt",
    "columns": [
      {
        "id": "density",
        "label": "$\\rho$",
        "unit": "$\\mathrm{kg/m^3}$"
      },
      {
        "id": "cp",
        "label": "$c_p$",
        "unit": "$\\mathrm{J/(kg\\,K)}$"
      },
      {
        "id": "conductivity",
        "label": "$k$",
        "unit": "$\\mathrm{W/(m\\,K)}$"
      },
      {
        "id": "alpha",
        "label": "$\\alpha$",
        "unit": "$10^{-6}\\,\\mathrm{m^2/s}$"
      }
    ],
    "rows": [
      {"id": "aluminum-pure", "label": "Aluminium murni", "values": {"density": "2702", "cp": "903", "conductivity": "237", "alpha": "97.1"}},
      {"id": "aluminum-2024", "label": "Aluminium 2024-T6", "values": {"density": "2770", "cp": "875", "conductivity": "177", "alpha": "73.0"}},
      {"id": "copper-pure", "label": "Tembaga murni", "values": {"density": "8933", "cp": "385", "conductivity": "401", "alpha": "117"}},
      {"id": "brass-70-30", "label": "Kuningan 70% Cu, 30% Zn", "values": {"density": "8530", "cp": "380", "conductivity": "110", "alpha": "33.9"}},
      {"id": "iron-pure", "label": "Besi murni", "values": {"density": "7870", "cp": "447", "conductivity": "80.2", "alpha": "23.1"}},
      {"id": "steel-1010", "label": "Baja AISI 1010", "values": {"density": "7832", "cp": "434", "conductivity": "63.9", "alpha": "18.8"}}
    ],
    "sources": [
      {
        "label": "Incropera dkk. · Fundamentals of Heat and Mass Transfer, edisi 7",
        "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
        "note": "Tabel A.1, kolom Properties at 300 K, enam bahan pada halaman cetak 983–984.",
        "pages": [
          1009,
          1010
        ]
      }
    ],
    "examAvailable": true,
    "rowLabel": "Bahan",
    "notes": [
      "Nama dan komposisi bahan membatasi pemakaian data. Perubahan suhu dapat mengubah sifat.",
      "Tembaga pada UP-2 2024 memakai $k=392$ dan $c_p=389$ dari soal, bukan $k=401$ dan $c_p=385$ pada baris 300 K ini."
    ]
  },
  "english": {
    "title": "Metals at 300 K · A.1 excerpt",
    "description": "Six materials and four properties at 300 K. Melting points and other temperature columns are omitted.",
    "columns": [
      {
        "id": "density",
        "label": "$\\rho$"
      },
      {
        "id": "cp",
        "label": "$c_p$"
      },
      {
        "id": "conductivity",
        "label": "$k$"
      },
      {
        "id": "alpha",
        "label": "$\\alpha$"
      }
    ],
    "sources": [
      {
        "label": "Incropera et al. · Fundamentals of Heat and Mass Transfer, 7th edition",
        "note": "Table A.1, Properties at 300 K columns, six materials on printed pages 983–984."
      }
    ],
    "rowLabel": "Material",
    "notes": [
      "Material identity and composition limit the use of these data. Properties can change with temperature.",
      "UP-2 2024 copper uses the supplied $k=392$ and $c_p=389$, rather than $k=401$ and $c_p=385$ from this 300 K row."
    ],
    "rows": [
      {"id": "aluminum-pure", "label": "Pure aluminum"},
      {"id": "aluminum-2024", "label": "Aluminum 2024-T6"},
      {"id": "copper-pure", "label": "Pure copper"},
      {"id": "brass-70-30", "label": "Cartridge brass, 70% Cu, 30% Zn"},
      {"id": "iron-pure", "label": "Pure iron"},
      {"id": "steel-1010", "label": "AISI 1010 steel"}
    ]
  }
}
];

export const heatReferenceTables: ReferenceTable[] = tableDefinitions.map(({ table }) => table);
export const heatReferenceTableTranslations: Record<string, TextTranslation<ReferenceTable>> =
  Object.fromEntries(tableDefinitions.map(({ table, english }) => [table.id, english]));

type AuthoredUse = ReferenceTableUse & { englishCaption: string };
type ItemReferences = { problem: AuthoredUse[]; steps: Record<string, AuthoredUse[]> };
const itemReferences: Record<string, ItemReferences> = {
  "ht-2024-e1-q1": {
    "problem": [
      {
        "tableId": "ht-wire-2024-data",
        "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
        "englishCaption": "Marked cells are the inputs used in this part.",
        "highlights": [
          {
            "rowId": "k-plastic",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "h",
            "columnIds": [
              "value",
              "unit"
            ]
          }
        ]
      }
    ],
    "steps": {
      "ht-2024-e1-q1-s2": [
        {
          "tableId": "ht-wire-2024-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di langkah ini.",
          "englishCaption": "Marked cells are the inputs used in this step.",
          "highlights": [
            {
              "rowId": "h",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "ht-2024-e1-q1-s3": [
        {
          "tableId": "ht-wire-2024-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di langkah ini.",
          "englishCaption": "Marked cells are the inputs used in this step.",
          "highlights": [
            {
              "rowId": "k-plastic",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "ht-2024-e1-q1-s5": [
        {
          "tableId": "ht-wire-2024-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di langkah ini.",
          "englishCaption": "Marked cells are the inputs used in this step.",
          "highlights": [
            {
              "rowId": "k-plastic",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "h",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ]
    }
  },
  "ht-2024-e1-q2": {
    "problem": [
      {
        "tableId": "ht-buried-pipe-2024-data",
        "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
        "englishCaption": "Marked cells are the inputs used in this part.",
        "highlights": [
          {
            "rowId": "k-soil",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "rho-oil",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "cp-oil",
            "columnIds": [
              "value",
              "unit"
            ]
          }
        ]
      }
    ],
    "steps": {
      "ht-2024-e1-q2-s2": [
        {
          "tableId": "ht-buried-pipe-2024-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "k-soil",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "ht-2024-e1-q2-s3": [
        {
          "tableId": "ht-buried-pipe-2024-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di langkah ini.",
          "englishCaption": "Marked cells are the inputs used in this step.",
          "highlights": [
            {
              "rowId": "rho-oil",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "ht-2024-e1-q2-s4": [
        {
          "tableId": "ht-buried-pipe-2024-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di langkah ini.",
          "englishCaption": "Marked cells are the inputs used in this step.",
          "highlights": [
            {
              "rowId": "cp-oil",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ]
    }
  },
  "ht-2024-e2-q1": {
    "problem": [
      {
        "tableId": "ht-copper-2024-data",
        "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
        "englishCaption": "Marked cells are the inputs used in this part.",
        "highlights": [
          {
            "rowId": "k",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "rho",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "cp",
            "columnIds": [
              "value",
              "unit"
            ]
          }
        ]
      },
      {
        "tableId": "ht-sphere-air-2024-data",
        "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
        "englishCaption": "Marked cells are the inputs used in this part.",
        "highlights": [
          {
            "rowId": "rho",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "k",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "mu",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "pr",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "mu-surface",
            "columnIds": [
              "value",
              "unit"
            ]
          }
        ]
      }
    ],
    "steps": {
      "ht-2024-e2-q1-s2": [
        {
          "tableId": "ht-copper-2024-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "k",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "ht-2024-e2-q1-s4": [
        {
          "tableId": "ht-copper-2024-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "rho",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "cp",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "ht-2024-e2-q1-s1": [
        {
          "tableId": "ht-sphere-air-2024-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "rho",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "k",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "mu",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "pr",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "mu-surface",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ]
    }
  },
  "ht-2024-e2-q2": {
    "problem": [
      {
        "tableId": "ht-oil-pipe-2024-data",
        "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
        "englishCaption": "Marked cells are the inputs used in this part.",
        "highlights": [
          {
            "rowId": "cp",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "k",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "mu",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "pr",
            "columnIds": [
              "value",
              "unit"
            ]
          }
        ]
      }
    ],
    "steps": {
      "ht-2024-e2-q2-s1": [
        {
          "tableId": "ht-oil-pipe-2024-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "mu",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        },
        {
          "tableId": "ht-engine-oil",
          "caption": "Sebagai pemeriksaan sumber: 330 K memberi sifat yang sama setelah konversi. Kolom Pr tidak ditandai karena soal memakai 1200.",
          "englishCaption": "Source check: the 330 K row gives the same properties after conversion. Pr is unmarked because the problem uses 1200.",
          "highlights": [
            {
              "rowId": "t330",
              "columnIds": [
                "temperature",
                "cp",
                "conductivity",
                "mu"
              ]
            }
          ]
        }
      ],
      "ht-2024-e2-q2-s2": [
        {
          "tableId": "ht-oil-pipe-2024-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "pr",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "ht-2024-e2-q2-s3": [
        {
          "tableId": "ht-oil-pipe-2024-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "pr",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "k",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "ht-2024-e2-q2-s4": [
        {
          "tableId": "ht-oil-pipe-2024-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "cp",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ]
    }
  },
  "ht-2024-e3-q1": {
    "problem": [
      {
        "tableId": "ht-ammonia-exam2024",
        "caption": "Baris −15 °C dari foto lampiran. Periksa satuan sebelum memakai angka; data belum cukup untuk fluks nukleat tunggal.",
        "englishCaption": "The −15 °C row from the appendix photograph. Check units; these data do not determine a unique nucleate-boiling flux.",
        "highlights": [
          {
            "rowId": "t-minus15",
            "columnIds": [
              "temperature",
              "h-liquid",
              "h-vapor",
              "cp-liquid",
              "mu-liquid"
            ]
          }
        ]
      },
      {
        "tableId": "ht-ammonia-2024-coefficients",
        "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
        "englishCaption": "Marked cells are the inputs used in this part.",
        "highlights": [
          {
            "rowId": "surface-tension",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "csf",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "n",
            "columnIds": [
              "value",
              "unit"
            ]
          }
        ]
      }
    ],
    "steps": {
      "ht-2024-e3-q1-s1": [
        {
          "tableId": "ht-ammonia-exam2024",
          "caption": "Baris −15 °C dari foto lampiran. Periksa satuan sebelum memakai angka; data belum cukup untuk fluks nukleat tunggal.",
          "englishCaption": "The −15 °C row from the appendix photograph. Check units; these data do not determine a unique nucleate-boiling flux.",
          "highlights": [
            {
              "rowId": "t-minus15",
              "columnIds": [
                "temperature",
                "h-liquid",
                "h-vapor",
                "cp-liquid",
                "mu-liquid"
              ]
            }
          ]
        }
      ],
      "ht-2024-e3-q1-s2": [
        {
          "tableId": "ht-ammonia-2024-coefficients",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "surface-tension",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "csf",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "n",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        },
        {
          "tableId": "ht-ammonia-exam2024",
          "caption": "Pakai dua massa jenis, viskositas, dan kalor jenis dari baris soal. Kalor laten sudah dihitung dari selisih entalpi.",
          "englishCaption": "Read the two densities, viscosity, and heat capacity from the supplied row. Latent heat has already been computed from the enthalpy difference.",
          "highlights": [
            {
              "rowId": "t-minus15",
              "columnIds": [
                "rho-liquid",
                "rho-vapor",
                "mu-liquid",
                "cp-liquid"
              ]
            }
          ]
        }
      ]
    }
  },
  "ht-2024-e3-q2": {
    "problem": [
      {
        "tableId": "ht-condenser-2024-data",
        "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
        "englishCaption": "Marked cells are the inputs used in this part.",
        "highlights": [
          {
            "rowId": "k-wall",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "ho",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "mu",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "k",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "cp",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "pr",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "hfg",
            "columnIds": [
              "value",
              "unit"
            ]
          }
        ]
      }
    ],
    "steps": {
      "ht-2024-e3-q2-s1": [
        {
          "tableId": "ht-condenser-2024-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "mu",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "pr",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "k",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "ht-2024-e3-q2-s2": [
        {
          "tableId": "ht-condenser-2024-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "k-wall",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "ho",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "ht-2024-e3-q2-s3": [
        {
          "tableId": "ht-condenser-2024-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "cp",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "ht-2024-e3-q2-s4": [
        {
          "tableId": "ht-condenser-2024-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di langkah ini.",
          "englishCaption": "Marked cells are the inputs used in this step.",
          "highlights": [
            {
              "rowId": "cp",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "hfg",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ]
    }
  },
  "ht-2025-e1-q2": {
    "problem": [
      {
        "tableId": "ht-concrete-2025-data",
        "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
        "englishCaption": "Marked cells are the inputs used in this part.",
        "highlights": [
          {
            "rowId": "k",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "h",
            "columnIds": [
              "value",
              "unit"
            ]
          }
        ]
      }
    ],
    "steps": {
      "ht-2025-e1-q2-s2": [
        {
          "tableId": "ht-concrete-2025-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di langkah ini.",
          "englishCaption": "Marked cells are the inputs used in this step.",
          "highlights": [
            {
              "rowId": "k",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "ht-2025-e1-q2-s3": [
        {
          "tableId": "ht-concrete-2025-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di langkah ini.",
          "englishCaption": "Marked cells are the inputs used in this step.",
          "highlights": [
            {
              "rowId": "h",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ]
    }
  },
  "ht-2025-e2-q1": {
    "problem": [
      {
        "tableId": "ht-brick-2025-data",
        "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
        "englishCaption": "Marked cells are the inputs used in this part.",
        "highlights": [
          {
            "rowId": "rho",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "k",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "cp",
            "columnIds": [
              "value",
              "unit"
            ]
          }
        ]
      }
    ],
    "steps": {
      "ht-2025-e2-q1-s1": [
        {
          "tableId": "ht-brick-2025-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "rho",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "k",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "cp",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "ht-2025-e2-q1-s3": [
        {
          "tableId": "ht-plane-wall-transient",
          "caption": "Tabel buku menunjukkan koefisien satu suku. Pembahasan menghitung akar langsung; tabel hasil model di bawah menyimpan angka yang benar-benar dipakai.",
          "englishCaption": "The book tabulates one-term coefficients. This solution solves the roots directly; the model-results table contains its actual inputs."
        },
        {
          "tableId": "ht-brick-eigenvalues",
          "caption": "Akar dan koefisien dihitung untuk masing-masing Bi. Nilai ini masuk perbandingan satu suku, lalu pemeriksaan deret penuh.",
          "englishCaption": "Roots and coefficients are computed for each Biot number. They enter the one-term comparison and the full-series check.",
          "highlights": [
            {
              "rowId": "x",
              "columnIds": [
                "bi",
                "zeta",
                "c"
              ]
            },
            {
              "rowId": "y",
              "columnIds": [
                "bi",
                "zeta",
                "c"
              ]
            },
            {
              "rowId": "z",
              "columnIds": [
                "bi",
                "zeta",
                "c"
              ]
            }
          ]
        }
      ]
    }
  },
  "ht-2025-e2-q2": {
    "problem": [
      {
        "tableId": "ht-water-saturated",
        "caption": "Suhu rata-rata $333.15\\,\\mathrm K$ berada di antara 330 dan 335 K. Pakai kolom cair $c_p$, $k$, dan $\\mu$ pada kedua baris.",
        "englishCaption": "The mean temperature $333.15\\,\\mathrm K$ lies between 330 and 335 K. Use liquid $c_p$, $k$, and $\\mu$ from both rows.",
        "highlights": [
          {
            "rowId": "t330",
            "columnIds": [
              "temperature",
              "cp-liquid",
              "k-liquid",
              "mu-liquid"
            ]
          },
          {
            "rowId": "t335",
            "columnIds": [
              "temperature",
              "cp-liquid",
              "k-liquid",
              "mu-liquid"
            ]
          }
        ]
      }
    ],
    "steps": {
      "ht-2025-e2-q2-s1": [
        {
          "tableId": "ht-water-saturated",
          "caption": "Suhu rata-rata $333.15\\,\\mathrm K$ berada di antara 330 dan 335 K. Pakai kolom cair $c_p$, $k$, dan $\\mu$ pada kedua baris.",
          "englishCaption": "The mean temperature $333.15\\,\\mathrm K$ lies between 330 and 335 K. Use liquid $c_p$, $k$, and $\\mu$ from both rows.",
          "highlights": [
            {
              "rowId": "t330",
              "columnIds": [
                "temperature",
                "cp-liquid",
                "k-liquid",
                "mu-liquid"
              ]
            },
            {
              "rowId": "t335",
              "columnIds": [
                "temperature",
                "cp-liquid",
                "k-liquid",
                "mu-liquid"
              ]
            }
          ]
        }
      ],
      "ht-2025-e2-q2-s2": [
        {
          "tableId": "ht-annulus-nu",
          "caption": "Pipa dalam bersuhu tetap, pipa luar terinsulasi: $D_i/D_o=0.25$ memilih $Nu_i=7.37$.",
          "englishCaption": "The inner wall is at constant temperature and the outer wall is insulated: $D_i/D_o=0.25$ selects $Nu_i=7.37$.",
          "highlights": [
            {
              "rowId": "ratio-025",
              "columnIds": [
                "ratio",
                "nu-inner"
              ]
            }
          ]
        }
      ]
    }
  },
  "ht-2024-e4-q2": {
    "problem": [
      {
        "tableId": "ht-erf",
        "caption": "Cari $\\operatorname{erf}(\\eta)=0.98161765$ di antara baris 1.60 dan 1.70. Keduanya masuk interpolasi pada langkah ini.",
        "englishCaption": "Locate $\\operatorname{erf}(\\eta)=0.98161765$ between 1.60 and 1.70. Both rows enter this step’s interpolation.",
        "highlights": [
          {
            "rowId": "eta-1-60",
            "columnIds": [
              "eta",
              "erf"
            ]
          },
          {
            "rowId": "eta-1-70",
            "columnIds": [
              "eta",
              "erf"
            ]
          }
        ]
      },
      {
        "tableId": "ht-diffusion-2024-data",
        "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
        "englishCaption": "Marked cells are the inputs used in this part.",
        "highlights": [
          {
            "rowId": "diffusivity",
            "columnIds": [
              "value",
              "unit"
            ]
          }
        ]
      }
    ],
    "steps": {
      "ht-2024-e4-q2-s4": [
        {
          "tableId": "ht-erf",
          "caption": "Cari $\\operatorname{erf}(\\eta)=0.98161765$ di antara baris 1.60 dan 1.70. Keduanya masuk interpolasi pada langkah ini.",
          "englishCaption": "Locate $\\operatorname{erf}(\\eta)=0.98161765$ between 1.60 and 1.70. Both rows enter this step’s interpolation.",
          "highlights": [
            {
              "rowId": "eta-1-60",
              "columnIds": [
                "eta",
                "erf"
              ]
            },
            {
              "rowId": "eta-1-70",
              "columnIds": [
                "eta",
                "erf"
              ]
            }
          ]
        }
      ],
      "ht-2024-e4-q2-s5": [
        {
          "tableId": "ht-diffusion-2024-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "diffusivity",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ]
    }
  },
  "ht-2025-e3-q1": {
    "problem": [
      {
        "tableId": "ht-water-saturated",
        "caption": "Pada 373.15 K, ambil $v_f$, $\\mu_f$, $k_f$, $c_{p,f}$, dan $\\beta_f$. Kolom Pr tidak ditandai: pembahasan menghitung Pr dari sifat ini.",
        "englishCaption": "At 373.15 K, read $v_f$, $\\mu_f$, $k_f$, $c_{p,f}$, and $\\beta_f$. Pr is unmarked because this solution computes it from these properties.",
        "highlights": [
          {
            "rowId": "t373-15",
            "columnIds": [
              "temperature",
              "v-liquid",
              "mu-liquid",
              "k-liquid",
              "cp-liquid",
              "beta-liquid"
            ]
          }
        ]
      }
    ],
    "steps": {
      "ht-2025-e3-q1-s1": [
        {
          "tableId": "ht-water-saturated",
          "caption": "Pada 373.15 K, ambil $v_f$, $\\mu_f$, $k_f$, $c_{p,f}$, dan $\\beta_f$. Kolom Pr tidak ditandai: pembahasan menghitung Pr dari sifat ini.",
          "englishCaption": "At 373.15 K, read $v_f$, $\\mu_f$, $k_f$, $c_{p,f}$, and $\\beta_f$. Pr is unmarked because this solution computes it from these properties.",
          "highlights": [
            {
              "rowId": "t373-15",
              "columnIds": [
                "temperature",
                "v-liquid",
                "mu-liquid",
                "k-liquid",
                "cp-liquid",
                "beta-liquid"
              ]
            }
          ]
        }
      ],
      "ht-2025-e3-q1-s2": [
        {
          "tableId": "ht-solution-constants",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "gravity",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ]
    }
  },
  "ht-2025-e3-q2": {
    "problem": [
      {
        "tableId": "ht-hx-2025-data",
        "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
        "englishCaption": "Marked cells are the inputs used in this part.",
        "highlights": [
          {
            "rowId": "cp-oil",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "cp-water",
            "columnIds": [
              "value",
              "unit"
            ]
          }
        ]
      }
    ],
    "steps": {
      "ht-2025-e3-q2-s1": [
        {
          "tableId": "ht-hx-2025-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di langkah ini.",
          "englishCaption": "Marked cells are the inputs used in this step.",
          "highlights": [
            {
              "rowId": "cp-oil",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "ht-2025-e3-q2-s4": [
        {
          "tableId": "ht-hx-2025-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di langkah ini.",
          "englishCaption": "Marked cells are the inputs used in this step.",
          "highlights": [
            {
              "rowId": "cp-water",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "ht-2025-e3-q2-s5": [
        {
          "tableId": "ht-hx-2025-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di langkah ini.",
          "englishCaption": "Marked cells are the inputs used in this step.",
          "highlights": [
            {
              "rowId": "cp-oil",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "cp-water",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ]
    }
  },
  "ht-2025-e4-q1": {
    "problem": [
      {
        "tableId": "ht-blackbody-fraction",
        "caption": "Hanya untuk alternatif 4–7 µm pada 1000 K: gunakan $F(4000)$ dan $F(7000)$. Satuan mm yang tercetak tetap dibahas terpisah.",
        "englishCaption": "Only for the alternative 4–7 µm interpretation at 1000 K: use $F(4000)$ and $F(7000)$. The printed mm units are treated separately.",
        "highlights": [
          {
            "rowId": "lt-4000",
            "columnIds": [
              "lambda-t",
              "fraction"
            ]
          },
          {
            "rowId": "lt-7000",
            "columnIds": [
              "lambda-t",
              "fraction"
            ]
          }
        ]
      },
      {
        "tableId": "ht-solution-constants",
        "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
        "englishCaption": "Marked cells are the inputs used in this part.",
        "highlights": [
          {
            "rowId": "sigma",
            "columnIds": [
              "value",
              "unit"
            ]
          }
        ]
      }
    ],
    "steps": {
      "ht-2025-e4-q1-s1": [
        {
          "tableId": "ht-blackbody-fraction",
          "caption": "Hanya untuk alternatif 4–7 µm pada 1000 K: gunakan $F(4000)$ dan $F(7000)$. Satuan mm yang tercetak tetap dibahas terpisah.",
          "englishCaption": "Only for the alternative 4–7 µm interpretation at 1000 K: use $F(4000)$ and $F(7000)$. The printed mm units are treated separately.",
          "highlights": [
            {
              "rowId": "lt-4000",
              "columnIds": [
                "lambda-t",
                "fraction"
              ]
            },
            {
              "rowId": "lt-7000",
              "columnIds": [
                "lambda-t",
                "fraction"
              ]
            }
          ]
        },
        {
          "tableId": "ht-solution-constants",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "sigma",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ]
    }
  },
  "ht-2025-e4-q2": {
    "problem": [
      {
        "tableId": "ht-reaction-2025-data",
        "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
        "englishCaption": "Marked cells are the inputs used in this part.",
        "highlights": [
          {
            "rowId": "diffusivity",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "reaction",
            "columnIds": [
              "value",
              "unit"
            ]
          }
        ]
      }
    ],
    "steps": {
      "ht-2025-e4-q2-s2": [
        {
          "tableId": "ht-reaction-2025-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di langkah ini.",
          "englishCaption": "Marked cells are the inputs used in this step.",
          "highlights": [
            {
              "rowId": "diffusivity",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "ht-2025-e4-q2-s3": [
        {
          "tableId": "ht-reaction-2025-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di langkah ini.",
          "englishCaption": "Marked cells are the inputs used in this step.",
          "highlights": [
            {
              "rowId": "reaction",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "ht-2025-e4-q2-s4": [
        {
          "tableId": "ht-reaction-2025-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di langkah ini.",
          "englishCaption": "Marked cells are the inputs used in this step.",
          "highlights": [
            {
              "rowId": "diffusivity",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "reaction",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ]
    }
  },
  "ht-2024-e4-q1": {
    "problem": [
      {
        "tableId": "ht-radiation-2024-data",
        "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
        "englishCaption": "Marked cells are the inputs used in this part.",
        "highlights": [
          {
            "rowId": "epsilon-tube",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "epsilon-shield",
            "columnIds": [
              "value",
              "unit"
            ]
          }
        ]
      }
    ],
    "steps": {
      "ht-2024-e4-q1-s2": [
        {
          "tableId": "ht-radiation-2024-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di langkah ini.",
          "englishCaption": "Marked cells are the inputs used in this step.",
          "highlights": [
            {
              "rowId": "epsilon-tube",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "epsilon-shield",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "ht-2024-e4-q1-s3": [
        {
          "tableId": "ht-solution-constants",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di langkah ini.",
          "englishCaption": "Marked cells are the inputs used in this step.",
          "highlights": [
            {
              "rowId": "sigma",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ]
    }
  },
  "ht-up1-es01": {
    "problem": [
      {
        "tableId": "ht-up1-sphere-data",
        "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
        "englishCaption": "Marked cells are the inputs used in this part.",
        "highlights": [
          {
            "rowId": "k",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "h",
            "columnIds": [
              "value",
              "unit"
            ]
          }
        ]
      }
    ],
    "steps": {
      "sphere-profile": [
        {
          "tableId": "ht-up1-sphere-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "k",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "sphere-surface": [
        {
          "tableId": "ht-up1-sphere-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "h",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "sphere-maximum": [
        {
          "tableId": "ht-up1-sphere-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "k",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "sphere-design": [
        {
          "tableId": "ht-up1-sphere-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "k",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ]
    }
  },
  "ht-up1-es02": {
    "problem": [
      {
        "tableId": "ht-up1-pipe-data",
        "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
        "englishCaption": "Marked cells are the inputs used in this part.",
        "highlights": [
          {
            "rowId": "k-soil",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "rho-oil",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "cp-oil",
            "columnIds": [
              "value",
              "unit"
            ]
          }
        ]
      }
    ],
    "steps": {
      "buried-rate": [
        {
          "tableId": "ht-up1-pipe-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "k-soil",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "buried-mass": [
        {
          "tableId": "ht-up1-pipe-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "rho-oil",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "buried-energy": [
        {
          "tableId": "ht-up1-pipe-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "cp-oil",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ]
    }
  },
  "ht-up2-es01": {
    "problem": [
      {
        "tableId": "ht-up2-sphere-solid-data",
        "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
        "englishCaption": "Marked cells are the inputs used in this part.",
        "highlights": [
          {
            "rowId": "rho",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "cp",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "k",
            "columnIds": [
              "value",
              "unit"
            ]
          }
        ]
      },
      {
        "tableId": "ht-up2-sphere-air-data",
        "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
        "englishCaption": "Marked cells are the inputs used in this part.",
        "highlights": [
          {
            "rowId": "rho",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "mu",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "k",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "pr",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "mu-surface",
            "columnIds": [
              "value",
              "unit"
            ]
          }
        ]
      }
    ],
    "steps": {
      "heating-biot": [
        {
          "tableId": "ht-up2-sphere-solid-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "k",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "heating-time": [
        {
          "tableId": "ht-up2-sphere-solid-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "rho",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "cp",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "heating-energy": [
        {
          "tableId": "ht-up2-sphere-solid-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "rho",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "cp",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "heating-convection": [
        {
          "tableId": "ht-up2-sphere-air-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "rho",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "mu",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "k",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "pr",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "mu-surface",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ]
    }
  },
  "ht-up2-es02": {
    "problem": [
      {
        "tableId": "ht-up2-oil-data",
        "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
        "englishCaption": "Marked cells are the inputs used in this part.",
        "highlights": [
          {
            "rowId": "mu",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "k",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "cp",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "pr",
            "columnIds": [
              "value",
              "unit"
            ]
          }
        ]
      }
    ],
    "steps": {
      "pipe-regime": [
        {
          "tableId": "ht-up2-oil-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "mu",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "pr",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "pipe-hausen": [
        {
          "tableId": "ht-up2-oil-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "pr",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "k",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "pipe-values": [
        {
          "tableId": "ht-up2-oil-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "cp",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ]
    }
  },
  "up3-es01": {
    "problem": [
      {
        "tableId": "ht-up3-vertical-air-data",
        "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
        "englishCaption": "Marked cells are the inputs used in this part.",
        "highlights": [
          {
            "rowId": "k",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "nu",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "alpha",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "beta",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "gravity",
            "columnIds": [
              "value",
              "unit"
            ]
          }
        ]
      }
    ],
    "steps": {
      "up3-es01-s2": [
        {
          "tableId": "ht-up3-vertical-air-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "nu",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "alpha",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "beta",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "gravity",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "up3-es01-s3": [
        {
          "tableId": "ht-up3-vertical-air-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "k",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ]
    }
  },
  "up3-es02": {
    "problem": [
      {
        "tableId": "ht-up3-horizontal-air-data",
        "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
        "englishCaption": "Marked cells are the inputs used in this part.",
        "highlights": [
          {
            "rowId": "k",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "nu",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "alpha",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "beta",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "gravity",
            "columnIds": [
              "value",
              "unit"
            ]
          }
        ]
      }
    ],
    "steps": {
      "up3-es02-s2": [
        {
          "tableId": "ht-up3-horizontal-air-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "nu",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "alpha",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "beta",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "gravity",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "up3-es02-s3": [
        {
          "tableId": "ht-up3-horizontal-air-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "k",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "up3-es02-s4": [
        {
          "tableId": "ht-up3-horizontal-air-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "k",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ]
    }
  },
  "up3-es03": {
    "problem": [
      {
        "tableId": "ht-up3-boiling-water-data",
        "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
        "englishCaption": "Marked cells are the inputs used in this part.",
        "highlights": [
          {
            "rowId": "rho-liquid",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "rho-vapor",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "mu-liquid",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "cp-liquid",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "pr-liquid",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "hfg",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "surface-tension",
            "columnIds": [
              "value",
              "unit"
            ]
          }
        ]
      },
      {
        "tableId": "ht-up3-boiling-coefficients",
        "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
        "englishCaption": "Marked cells are the inputs used in this part.",
        "highlights": [
          {
            "rowId": "csf",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "n",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "c-chf",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "gravity",
            "columnIds": [
              "value",
              "unit"
            ]
          }
        ]
      }
    ],
    "steps": {
      "up3-es03-s2": [
        {
          "tableId": "ht-up3-boiling-water-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "rho-liquid",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "rho-vapor",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "mu-liquid",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "cp-liquid",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "pr-liquid",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "hfg",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "surface-tension",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        },
        {
          "tableId": "ht-up3-boiling-coefficients",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "csf",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "n",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "gravity",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        },
        {
          "tableId": "ht-rohsenow",
          "caption": "Pasangan air–tembaga bersih yang dipoles memilih $C_{s,f}=0.0128$ dan $n=1$.",
          "englishCaption": "Clean polished copper with water selects $C_{s,f}=0.0128$ and $n=1$.",
          "highlights": [
            {
              "rowId": "water-copper-polished",
              "columnIds": [
                "csf",
                "n"
              ]
            }
          ]
        }
      ],
      "up3-es03-s4": [
        {
          "tableId": "ht-up3-boiling-water-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "hfg",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "up3-es03-s5": [
        {
          "tableId": "ht-up3-boiling-water-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "rho-liquid",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "rho-vapor",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "hfg",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "surface-tension",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        },
        {
          "tableId": "ht-up3-boiling-coefficients",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "c-chf",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "gravity",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ]
    }
  },
  "up3-es04": {
    "problem": [
      {
        "tableId": "ht-up3-boiling-water-data",
        "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
        "englishCaption": "Marked cells are the inputs used in this part.",
        "highlights": [
          {
            "rowId": "rho-liquid",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "rho-vapor",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "mu-liquid",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "cp-liquid",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "pr-liquid",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "hfg",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "surface-tension",
            "columnIds": [
              "value",
              "unit"
            ]
          }
        ]
      },
      {
        "tableId": "ht-up3-boiling-coefficients",
        "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
        "englishCaption": "Marked cells are the inputs used in this part.",
        "highlights": [
          {
            "rowId": "csf",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "n",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "c-chf",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "gravity",
            "columnIds": [
              "value",
              "unit"
            ]
          }
        ]
      }
    ],
    "steps": {
      "up3-es04-s2": [
        {
          "tableId": "ht-up3-boiling-water-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "rho-liquid",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "rho-vapor",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "mu-liquid",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "cp-liquid",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "pr-liquid",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "hfg",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "surface-tension",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        },
        {
          "tableId": "ht-up3-boiling-coefficients",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "csf",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "n",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "gravity",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        },
        {
          "tableId": "ht-rohsenow",
          "caption": "Pasangan air–tembaga bersih yang dipoles memilih $C_{s,f}=0.0128$ dan $n=1$.",
          "englishCaption": "Clean polished copper with water selects $C_{s,f}=0.0128$ and $n=1$.",
          "highlights": [
            {
              "rowId": "water-copper-polished",
              "columnIds": [
                "csf",
                "n"
              ]
            }
          ]
        }
      ],
      "up3-es04-s4": [
        {
          "tableId": "ht-up3-boiling-water-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "rho-liquid",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "rho-vapor",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "hfg",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "surface-tension",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        },
        {
          "tableId": "ht-up3-boiling-coefficients",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "c-chf",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "gravity",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ]
    }
  },
  "up3-es05": {
    "problem": [
      {
        "tableId": "ht-up3-vertical-condensation-data",
        "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
        "englishCaption": "Marked cells are the inputs used in this part.",
        "highlights": [
          {
            "rowId": "rho-liquid",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "rho-vapor",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "mu",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "k",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "cp",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "hfg",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "gravity",
            "columnIds": [
              "value",
              "unit"
            ]
          }
        ]
      }
    ],
    "steps": {
      "up3-es05-s1": [
        {
          "tableId": "ht-up3-vertical-condensation-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "cp",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "hfg",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "up3-es05-s2": [
        {
          "tableId": "ht-up3-vertical-condensation-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "rho-liquid",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "rho-vapor",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "mu",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "k",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "gravity",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "up3-es05-s3": [
        {
          "tableId": "ht-up3-vertical-condensation-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di langkah ini.",
          "englishCaption": "Marked cells are the inputs used in this step.",
          "highlights": [
            {
              "rowId": "mu",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "up3-es05-s4": [
        {
          "tableId": "ht-up3-vertical-condensation-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di langkah ini.",
          "englishCaption": "Marked cells are the inputs used in this step.",
          "highlights": [
            {
              "rowId": "k",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ]
    }
  },
  "up3-es06": {
    "problem": [
      {
        "tableId": "ht-up3-tube-condensation-data",
        "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
        "englishCaption": "Marked cells are the inputs used in this part.",
        "highlights": [
          {
            "rowId": "rho-liquid",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "rho-vapor",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "mu",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "k",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "cp",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "hfg",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "gravity",
            "columnIds": [
              "value",
              "unit"
            ]
          }
        ]
      }
    ],
    "steps": {
      "up3-es06-s1": [
        {
          "tableId": "ht-up3-tube-condensation-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "cp",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "hfg",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "up3-es06-s2": [
        {
          "tableId": "ht-up3-tube-condensation-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "rho-liquid",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "rho-vapor",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "mu",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "k",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "gravity",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ]
    }
  },
  "up3-es07": {
    "problem": [
      {
        "tableId": "ht-up3-hx-a-data",
        "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
        "englishCaption": "Marked cells are the inputs used in this part.",
        "highlights": [
          {
            "rowId": "cp-hot",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "cp-cold",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "hh",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "hc",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "k-wall",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "rf-hot",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "rf-cold",
            "columnIds": [
              "value",
              "unit"
            ]
          }
        ]
      }
    ],
    "steps": {
      "up3-es07-s1": [
        {
          "tableId": "ht-up3-hx-a-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "cp-hot",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "cp-cold",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "up3-es07-s2": [
        {
          "tableId": "ht-up3-hx-a-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "hh",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "hc",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "k-wall",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "rf-hot",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "rf-cold",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ]
    }
  },
  "up3-es08": {
    "problem": [
      {
        "tableId": "ht-up3-hx-b-data",
        "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
        "englishCaption": "Marked cells are the inputs used in this part.",
        "highlights": [
          {
            "rowId": "cp-hot",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "cp-cold",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "u",
            "columnIds": [
              "value",
              "unit"
            ]
          }
        ]
      }
    ],
    "steps": {
      "up3-es08-s1": [
        {
          "tableId": "ht-up3-hx-b-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "cp-hot",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "cp-cold",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "up3-es08-s2": [
        {
          "tableId": "ht-up3-hx-b-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "u",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ]
    }
  },
  "ht-up4-a-radiation": {
    "problem": [
      {
        "tableId": "ht-up4-radiation-data",
        "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
        "englishCaption": "Marked cells are the inputs used in this part.",
        "highlights": [
          {
            "rowId": "epsilon1",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "epsilon2",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "epsilon2-new",
            "columnIds": [
              "value",
              "unit"
            ]
          }
        ]
      },
      {
        "tableId": "ht-physical-constants",
        "caption": "Gunakan $\\sigma=5.67\\times10^{-8}\\,\\mathrm{W/(m^2K^4)}$, sama nilainya dengan $5.670\\times10^{-8}$ yang dicetak buku.",
        "englishCaption": "Use $\\sigma=5.67\\times10^{-8}\\,\\mathrm{W/(m^2K^4)}$, numerically equal to the book’s printed $5.670\\times10^{-8}$.",
        "highlights": [
          {
            "rowId": "sigma",
            "columnIds": [
              "value",
              "unit"
            ]
          }
        ]
      }
    ],
    "steps": {
      "heat-rate": [
        {
          "tableId": "ht-up4-radiation-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "epsilon1",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "epsilon2",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        },
        {
          "tableId": "ht-physical-constants",
          "caption": "Gunakan $\\sigma=5.67\\times10^{-8}\\,\\mathrm{W/(m^2K^4)}$, sama nilainya dengan $5.670\\times10^{-8}$ yang dicetak buku.",
          "englishCaption": "Use $\\sigma=5.67\\times10^{-8}\\,\\mathrm{W/(m^2K^4)}$, numerically equal to the book’s printed $5.670\\times10^{-8}$.",
          "highlights": [
            {
              "rowId": "sigma",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "compare": [
        {
          "tableId": "ht-up4-radiation-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "epsilon1",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "epsilon2-new",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ]
    }
  },
  "ht-up4-a-diffusion": {
    "problem": [
      {
        "tableId": "ht-up4-diffusion-data",
        "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
        "englishCaption": "Marked cells are the inputs used in this part.",
        "highlights": [
          {
            "rowId": "diffusivity",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "eta",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "erfc",
            "columnIds": [
              "value",
              "unit"
            ]
          }
        ]
      }
    ],
    "steps": {
      "ratio": [
        {
          "tableId": "ht-up4-diffusion-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "eta",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "erfc",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "time": [
        {
          "tableId": "ht-up4-diffusion-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "eta",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "diffusivity",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ]
    }
  },
  "ht-up4-b-enclosure": {
    "problem": [
      {
        "tableId": "ht-up4-enclosure-data",
        "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
        "englishCaption": "Marked cells are the inputs used in this part.",
        "highlights": [
          {
            "rowId": "epsilon-source",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "epsilon-opening",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "rho-wall",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "epsilon-wall",
            "columnIds": [
              "value",
              "unit"
            ]
          }
        ]
      },
      {
        "tableId": "ht-blackbody-fraction",
        "caption": "Pita 3–6 µm pada 1000 K memakai $F(3000)=0.273232$ dan $F(6000)=0.737818$, sama dengan data yang diberikan mock.",
        "englishCaption": "The 3–6 µm band at 1000 K uses $F(3000)=0.273232$ and $F(6000)=0.737818$, matching the supplied mock data.",
        "highlights": [
          {
            "rowId": "lt-3000",
            "columnIds": [
              "lambda-t",
              "fraction"
            ]
          },
          {
            "rowId": "lt-6000",
            "columnIds": [
              "lambda-t",
              "fraction"
            ]
          }
        ]
      },
      {
        "tableId": "ht-physical-constants",
        "caption": "Gunakan $\\sigma=5.67\\times10^{-8}\\,\\mathrm{W/(m^2K^4)}$, sama nilainya dengan $5.670\\times10^{-8}$ yang dicetak buku.",
        "englishCaption": "Use $\\sigma=5.67\\times10^{-8}\\,\\mathrm{W/(m^2K^4)}$, numerically equal to the book’s printed $5.670\\times10^{-8}$.",
        "highlights": [
          {
            "rowId": "sigma",
            "columnIds": [
              "value",
              "unit"
            ]
          }
        ]
      }
    ],
    "steps": {
      "band": [
        {
          "tableId": "ht-up4-enclosure-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "epsilon-source",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        },
        {
          "tableId": "ht-blackbody-fraction",
          "caption": "Pita 3–6 µm pada 1000 K memakai $F(3000)=0.273232$ dan $F(6000)=0.737818$, sama dengan data yang diberikan mock.",
          "englishCaption": "The 3–6 µm band at 1000 K uses $F(3000)=0.273232$ and $F(6000)=0.737818$, matching the supplied mock data.",
          "highlights": [
            {
              "rowId": "lt-3000",
              "columnIds": [
                "lambda-t",
                "fraction"
              ]
            },
            {
              "rowId": "lt-6000",
              "columnIds": [
                "lambda-t",
                "fraction"
              ]
            }
          ]
        },
        {
          "tableId": "ht-physical-constants",
          "caption": "Gunakan $\\sigma=5.67\\times10^{-8}\\,\\mathrm{W/(m^2K^4)}$, sama nilainya dengan $5.670\\times10^{-8}$ yang dicetak buku.",
          "englishCaption": "Use $\\sigma=5.67\\times10^{-8}\\,\\mathrm{W/(m^2K^4)}$, numerically equal to the book’s printed $5.670\\times10^{-8}$.",
          "highlights": [
            {
              "rowId": "sigma",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "factors": [
        {
          "tableId": "ht-up4-enclosure-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "epsilon-source",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "epsilon-opening",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "cooled-wall": [
        {
          "tableId": "ht-up4-enclosure-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "rho-wall",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "epsilon-wall",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ]
    }
  },
  "ht-up4-b-reaction": {
    "problem": [
      {
        "tableId": "ht-up4-reaction-data",
        "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
        "englishCaption": "Marked cells are the inputs used in this part.",
        "highlights": [
          {
            "rowId": "diffusivity",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "ks",
            "columnIds": [
              "value",
              "unit"
            ]
          },
          {
            "rowId": "ks-new",
            "columnIds": [
              "value",
              "unit"
            ]
          }
        ]
      }
    ],
    "steps": {
      "profile": [
        {
          "tableId": "ht-up4-reaction-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "diffusivity",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "surface-balance": [
        {
          "tableId": "ht-up4-reaction-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "diffusivity",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "ks",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "resistances": [
        {
          "tableId": "ht-up4-reaction-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "diffusivity",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "ks",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ],
      "catalyst": [
        {
          "tableId": "ht-up4-reaction-data",
          "caption": "Sel yang ditandai adalah masukan yang dipakai di bagian ini.",
          "englishCaption": "Marked cells are the inputs used in this part.",
          "highlights": [
            {
              "rowId": "diffusivity",
              "columnIds": [
                "value",
                "unit"
              ]
            },
            {
              "rowId": "ks-new",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ]
    }
  },
  "ht-up4-mc26-solution": {
    "problem": [
      {
        "tableId": "ht-physical-constants",
        "caption": "Gunakan $\\sigma=5.67\\times10^{-8}\\,\\mathrm{W/(m^2K^4)}$, sama nilainya dengan $5.670\\times10^{-8}$ yang dicetak buku.",
        "englishCaption": "Use $\\sigma=5.67\\times10^{-8}\\,\\mathrm{W/(m^2K^4)}$, numerically equal to the book’s printed $5.670\\times10^{-8}$.",
        "highlights": [
          {
            "rowId": "sigma",
            "columnIds": [
              "value",
              "unit"
            ]
          }
        ]
      }
    ],
    "steps": {
      "ht-up4-mc26-solution-s2": [
        {
          "tableId": "ht-physical-constants",
          "caption": "Gunakan $\\sigma=5.67\\times10^{-8}\\,\\mathrm{W/(m^2K^4)}$, sama nilainya dengan $5.670\\times10^{-8}$ yang dicetak buku.",
          "englishCaption": "Use $\\sigma=5.67\\times10^{-8}\\,\\mathrm{W/(m^2K^4)}$, numerically equal to the book’s printed $5.670\\times10^{-8}$.",
          "highlights": [
            {
              "rowId": "sigma",
              "columnIds": [
                "value",
                "unit"
              ]
            }
          ]
        }
      ]
    }
  },
  "ht-m01-material": {
    "problem": [
      {
        "tableId": "ht-physical-constants",
        "caption": "Buka tabel untuk memeriksa kondisi acuan dan satuan.",
        "englishCaption": "Open the table to check its conditions and units."
      }
    ],
    "steps": {}
  },
  "ht-m02-material": {
    "problem": [
      {
        "tableId": "ht-metals-300k",
        "caption": "Buka tabel untuk memeriksa kondisi acuan dan satuan.",
        "englishCaption": "Open the table to check its conditions and units."
      }
    ],
    "steps": {}
  },
  "ht-m03-material": {
    "problem": [
      {
        "tableId": "ht-metals-300k",
        "caption": "Buka tabel untuk memeriksa kondisi acuan dan satuan.",
        "englishCaption": "Open the table to check its conditions and units."
      }
    ],
    "steps": {}
  },
  "ht-m04-material": {
    "problem": [
      {
        "tableId": "ht-wire-2024-data",
        "caption": "Buka tabel untuk memeriksa kondisi acuan dan satuan.",
        "englishCaption": "Open the table to check its conditions and units."
      }
    ],
    "steps": {}
  },
  "ht-m05-material": {
    "problem": [
      {
        "tableId": "ht-buried-pipe-2024-data",
        "caption": "Buka tabel untuk memeriksa kondisi acuan dan satuan.",
        "englishCaption": "Open the table to check its conditions and units."
      }
    ],
    "steps": {}
  },
  "ht-m06-material": {
    "problem": [
      {
        "tableId": "ht-metals-300k",
        "caption": "Buka tabel untuk memeriksa kondisi acuan dan satuan.",
        "englishCaption": "Open the table to check its conditions and units."
      },
      {
        "tableId": "ht-plane-wall-transient",
        "caption": "Buka tabel untuk memeriksa kondisi acuan dan satuan.",
        "englishCaption": "Open the table to check its conditions and units."
      }
    ],
    "steps": {}
  },
  "ht-m07-material": {
    "problem": [
      {
        "tableId": "ht-brick-2025-data",
        "caption": "Buka tabel untuk memeriksa kondisi acuan dan satuan.",
        "englishCaption": "Open the table to check its conditions and units."
      },
      {
        "tableId": "ht-plane-wall-transient",
        "caption": "Buka tabel untuk memeriksa kondisi acuan dan satuan.",
        "englishCaption": "Open the table to check its conditions and units."
      }
    ],
    "steps": {}
  },
  "ht-m08-material": {
    "problem": [
      {
        "tableId": "ht-air-atmospheric",
        "caption": "Buka tabel untuk memeriksa kondisi acuan dan satuan.",
        "englishCaption": "Open the table to check its conditions and units."
      }
    ],
    "steps": {}
  },
  "ht-m09-material": {
    "problem": [
      {
        "tableId": "ht-air-atmospheric",
        "caption": "Buka tabel untuk memeriksa kondisi acuan dan satuan.",
        "englishCaption": "Open the table to check its conditions and units."
      },
      {
        "tableId": "ht-sphere-air-2024-data",
        "caption": "Buka tabel untuk memeriksa kondisi acuan dan satuan.",
        "englishCaption": "Open the table to check its conditions and units."
      }
    ],
    "steps": {}
  },
  "ht-m10-material": {
    "problem": [
      {
        "tableId": "ht-water-saturated",
        "caption": "Buka tabel untuk memeriksa kondisi acuan dan satuan.",
        "englishCaption": "Open the table to check its conditions and units."
      },
      {
        "tableId": "ht-engine-oil",
        "caption": "Buka tabel untuk memeriksa kondisi acuan dan satuan.",
        "englishCaption": "Open the table to check its conditions and units."
      },
      {
        "tableId": "ht-annulus-nu",
        "caption": "Buka tabel untuk memeriksa kondisi acuan dan satuan.",
        "englishCaption": "Open the table to check its conditions and units."
      }
    ],
    "steps": {}
  },
  "ht-m11-material": {
    "problem": [
      {
        "tableId": "ht-air-atmospheric",
        "caption": "Buka tabel untuk memeriksa kondisi acuan dan satuan.",
        "englishCaption": "Open the table to check its conditions and units."
      },
      {
        "tableId": "ht-water-saturated",
        "caption": "Buka tabel untuk memeriksa kondisi acuan dan satuan.",
        "englishCaption": "Open the table to check its conditions and units."
      },
      {
        "tableId": "ht-physical-constants",
        "caption": "Buka tabel untuk memeriksa kondisi acuan dan satuan.",
        "englishCaption": "Open the table to check its conditions and units."
      }
    ],
    "steps": {}
  },
  "ht-m12-material": {
    "problem": [
      {
        "tableId": "ht-water-saturated",
        "caption": "Buka tabel untuk memeriksa kondisi acuan dan satuan.",
        "englishCaption": "Open the table to check its conditions and units."
      },
      {
        "tableId": "ht-rohsenow",
        "caption": "Buka tabel untuk memeriksa kondisi acuan dan satuan.",
        "englishCaption": "Open the table to check its conditions and units."
      }
    ],
    "steps": {}
  },
  "ht-m13-material": {
    "problem": [
      {
        "tableId": "ht-water-saturated",
        "caption": "Buka tabel untuk memeriksa kondisi acuan dan satuan.",
        "englishCaption": "Open the table to check its conditions and units."
      },
      {
        "tableId": "ht-engine-oil",
        "caption": "Buka tabel untuk memeriksa kondisi acuan dan satuan.",
        "englishCaption": "Open the table to check its conditions and units."
      }
    ],
    "steps": {}
  },
  "ht-m14-material": {
    "problem": [
      {
        "tableId": "ht-blackbody-fraction",
        "caption": "Buka tabel untuk memeriksa kondisi acuan dan satuan.",
        "englishCaption": "Open the table to check its conditions and units."
      },
      {
        "tableId": "ht-physical-constants",
        "caption": "Buka tabel untuk memeriksa kondisi acuan dan satuan.",
        "englishCaption": "Open the table to check its conditions and units."
      }
    ],
    "steps": {}
  },
  "ht-m15-material": {
    "problem": [
      {
        "tableId": "ht-physical-constants",
        "caption": "Buka tabel untuk memeriksa kondisi acuan dan satuan.",
        "englishCaption": "Open the table to check its conditions and units."
      }
    ],
    "steps": {}
  },
  "ht-m16-material": {
    "problem": [
      {
        "tableId": "ht-erf",
        "caption": "Buka tabel untuk memeriksa kondisi acuan dan satuan.",
        "englishCaption": "Open the table to check its conditions and units."
      }
    ],
    "steps": {}
  }
};

const interpolationDetails: Record<string, { id: string; en: string }> = {
  "ht-2025-e2-q2::ht-2025-e2-q2-s1": {
    "id": "Untuk membaca angka pada tabel, gunakan faktor interpolasi yang sama untuk tiap sifat:\n$$f=\\frac{333.15-330}{335-330}=0.63.$$\nDengan skala satuan tabel, $c_p=[4.184+0.63(4.186-4.184)]\\times1000=4185.26\\,\\mathrm{J/(kg\\,K)}$, $k=[650+0.63(656-650)]\\times10^{-3}=0.65378\\,\\mathrm{W/(m\\,K)}$, dan $\\mu=[489+0.63(453-489)]\\times10^{-6}=0.46632\\times10^{-3}\\,\\mathrm{Pa\\,s}$. Angka yang dibulatkan di awal langkah dipakai konsisten pada hitungan berikutnya.",
    "en": "Use the same interpolation fraction for every property:\n$$f=\\frac{333.15-330}{335-330}=0.63.$$\nApplying the table’s unit scales gives $c_p=[4.184+0.63(4.186-4.184)]\\times1000=4185.26\\,\\mathrm{J/(kg\\,K)}$, $k=[650+0.63(656-650)]\\times10^{-3}=0.65378\\,\\mathrm{W/(m\\,K)}$, and $\\mu=[489+0.63(453-489)]\\times10^{-6}=0.46632\\times10^{-3}\\,\\mathrm{Pa\\,s}$. The rounded values stated at the start of the step are retained in subsequent calculations."
  }
};

function sourceUses(uses: AuthoredUse[] | undefined): ReferenceTableUse[] | undefined {
  return uses?.length ? uses.map(({ englishCaption: _englishCaption, ...use }) => use) : undefined;
}

function translatedUses(uses: AuthoredUse[] | undefined): TextTranslation<ReferenceTableUse[]> | undefined {
  return uses?.length ? uses.map(({ englishCaption }) => ({ caption: englishCaption })) : undefined;
}

function augmentItem(item: LessonItem): LessonItem {
  const refs = itemReferences[item.id];
  if (!refs) return item;
  const referenceTables = sourceUses(refs.problem);
  if (item.kind !== 'problem') return { ...item, referenceTables };
  return {
    ...item,
    referenceTables,
    steps: item.steps.map(step => {
      const extra = interpolationDetails[item.id + '::' + step.id];
      return {
        ...step,
        ...(sourceUses(refs.steps[step.id]) ? { referenceTables: sourceUses(refs.steps[step.id]) } : {}),
        ...(extra ? { content: step.content + '\n\n' + extra.id } : {}),
      };
    }),
  };
}

function augmentTranslation(item: LessonItem, translation: LessonTranslation | undefined): LessonTranslation | undefined {
  const refs = itemReferences[item.id];
  if (!refs || !translation) return translation;
  const base = { ...translation, referenceTables: translatedUses(refs.problem) };
  if (item.kind !== 'problem' || !('steps' in translation) || !translation.steps) return base;
  return {
    ...base,
    steps: translation.steps.map(step => {
      const extra = interpolationDetails[item.id + '::' + step.id];
      return {
        ...step,
        ...(translatedUses(refs.steps[step.id]) ? { referenceTables: translatedUses(refs.steps[step.id]) } : {}),
        ...(extra && step.content ? { content: step.content + '\n\n' + extra.en } : {}),
      };
    }),
  };
}

/** Attach source-specific lookups at stable lesson/step IDs, preserving exam content and answers. */
export function withHeatReferenceTables(base: CourseConfig): CourseConfig {
  const english = base.translations?.en;
  const modules = base.modules.map(module => ({
    ...module,
    items: module.items.map(augmentItem),
  }));
  const mockExams = base.mockExams?.map(mock => ({
    ...mock,
    questions: mock.questions.map(question => {
      const refs = question.solutionId ? itemReferences[question.solutionId] : undefined;
      const referenceTables = sourceUses(refs?.problem);
      return referenceTables ? { ...question, referenceTables } : question;
    }),
  }));
  return {
    ...base,
    referenceTables: heatReferenceTables,
    modules,
    mockExams,
    translations: {
      ...base.translations,
      en: {
        ...english,
        referenceTables: heatReferenceTableTranslations,
        modules: Object.fromEntries(base.modules.map(module => {
          const translatedModule = english?.modules?.[module.id];
          return [module.id, {
            ...translatedModule,
            items: Object.fromEntries(module.items.flatMap(item => {
              const translation = augmentTranslation(item, translatedModule?.items?.[item.id]);
              return translation ? [[item.id, translation]] : [];
            })),
          }];
        })),
        mockExams: Object.fromEntries((base.mockExams ?? []).map(mock => {
          const translatedMock = english?.mockExams?.[mock.id];
          return [mock.id, {
            ...translatedMock,
            questions: translatedMock?.questions?.map(question => {
              const sourceQuestion = mock.questions.find(candidate => candidate.id === question.id);
              const refs = sourceQuestion?.solutionId ? itemReferences[sourceQuestion.solutionId] : undefined;
              const referenceTables = translatedUses(refs?.problem);
              return referenceTables ? { ...question, referenceTables } : question;
            }),
          }];
        })),
      },
    },
  };
}
