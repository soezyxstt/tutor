import type { ProblemItem } from '@tutor/core';

// Exam file and original wording audited independently of the worked solutions.
const evidence: Record<string, Pick<ProblemItem, 'sourceDetails' | 'examFigures' | 'sourceNotes'>> = {
  "ht-2024-e1-q1": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1-__nPL9OKePWbNCXRnbbiiZZh-ZpgYDj/view",
      "file": "UP1_Perpan_Essay_2024.pdf",
      "pages": [
        1
      ],
      "original": "1. [30 minutes] A 2-mm-diameter and 11-m-long electric wire is tightly wrapped with a 1-mm-thick plastic cover whose thermal conductivity is k = 0.15 W/m·°C. Electrical measurements indicate that a current of 10 A passes through the wire and there is a voltage drop of 8 V along the wire. If the insulated wire is exposed to a medium at T= 30°C with a heat transfer coefficient of h = 24 W/m²·°C,\na) draw schematic and thermal resistance of the electric wire including insulation [10%].\nb) write down reasonable assumptions to solve the problem [10%].\nc) determine volumetric heat generation rate in the electric wire [15%].\nd) determine heat flux at outer surface of the insulation [15%].\ne) find location of the maximum temperature and its temperature [20%].\nf) determine the temperature at the interface of the wire and the plastic cover in steady operation [20%].\ng) justify if doubling the thickness of the plastic cover will increase or decrease this interface temperature [10%].",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_Essay_2024.pdf](https://drive.google.com/file/d/1-__nPL9OKePWbNCXRnbbiiZZh-ZpgYDj/view), halaman 1.",
      "Konduktivitas kawat tidak tercantum. Nilai suhu maksimum tetap memuat k kawat."
    ]
  },
  "ht-2024-e1-q2": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1-__nPL9OKePWbNCXRnbbiiZZh-ZpgYDj/view",
      "file": "UP1_Perpan_Essay_2024.pdf",
      "pages": [
        1
      ],
      "original": "2. [30 minutes] A pipe carrying oil and having an inner diameter of 0.6 m is buried in soil of thermal conductivity 0.6 W/m·K at a depth of 6 m. The surface temperature of the pipe is 80°C. The surface of the soil is at –10°C.\na) draw schematic and thermal resistance of the electric wire including insulation [15%].\nb) write down reasonable assumptions to solve the problem [10%].\nc) determine the heat loss from the pipe for 1 m length [30%].\nd) determine the temperature drop in flow through a distance of 200 m, If the velocity is 2 m/s and the density is 900 kg/m³ and specific heat 2000 J/kg K [30%].\ne) Propose methods to reduce heat loss from the oil [15%].",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_Essay_2024.pdf](https://drive.google.com/file/d/1-__nPL9OKePWbNCXRnbbiiZZh-ZpgYDj/view), halaman 1.",
      "Hasil memakai diameter luar ≈ diameter dalam dan kedalaman diukur ke pusat pipa."
    ]
  },
  "ht-2024-e2-q1": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1nO0AJk0A_97xeoXEI4ZjU9Ee8H8en3CA/view",
      "file": "UP2_Perpan_Essay_2024.pdf",
      "pages": [
        1
      ],
      "original": "1. [30 minutes] A copper sphere with 20 mm diameter at an initial temperature 30°C, is subjected to hot air flow at 300°C and a velocity of 5 m/s. Estimate the time required for the copper sphere to reach 200°C.\n\nAssuming that Properties of copper are constant independent of temperature.\nCopper: Thermal conductivity (ks) = 392 W/m K, Density (ρs) = 8,933 kg/m³, Specific Heat (cp) = 389 J/kg K\nThermal Diffusivity (α )= 29.0 x 10⁻⁶ m²/s\n\nAir at 573 K: Density (ρf) = 0.596 kg/m³, Thermal conductivity (kf) = 0.0429 W/(m K), Absolute viscosity (μf) = 29.322 × 10⁻⁶ Ns/m², Prandtl number (Pr) = 0.71\n\nAir at 303 K: Density (ρf) = 1.128 kg/m³, Thermal conductivity (kf) = 0.258 W/(m K), Absolute viscosity (μf) = 18.6815 × 10⁻⁶ Ns/m², Prandtl number (Pr) = 0.71",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_Essay_2024.pdf](https://drive.google.com/file/d/1nO0AJk0A_97xeoXEI4ZjU9Ee8H8en3CA/view), halaman 1.",
      "Data difusivitas tembaga tidak konsisten; h memakai viskositas permukaan awal."
    ]
  },
  "ht-2024-e2-q2": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1nO0AJk0A_97xeoXEI4ZjU9Ee8H8en3CA/view",
      "file": "UP2_Perpan_Essay_2024.pdf",
      "pages": [
        1
      ],
      "original": "2. [30 minutes] A heater oil flows into the pipe with a diameter of 100 mm at a mass flow of 0.2 kg/s and a temperature of 50°C, respectively. The pipe surface temperature is constant at 150°C. The heater oil properties are cp= 2035 J/kg K, k = 0.141 W/m K, Pr = 1200, μ = 0.0836 N s/m².\n1. Check whether the exit is still in thermal entry length or not\n2. Calculate the mean exit temperature and the log mean temperature difference if the length of the pipe is 25 m.",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_Essay_2024.pdf](https://drive.google.com/file/d/1nO0AJk0A_97xeoXEI4ZjU9Ee8H8en3CA/view), halaman 1."
    ]
  },
  "ht-2024-e3-q1": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1j7yxKsmPS1af4F3uB3T4Ew7jqJWGOHof/view",
      "file": "UP3 (1)_Perpan_Essay_2024.jpg",
      "pages": [
        1
      ],
      "original": "1. [30 minutes] Ammonia liquid evaporates in a flooded type of evaporator at −15°C over tube surfaces immersed in the liquid. Brine at 0°C is circulated through the inside of the tubes and the tube surface is maintained at 0°C. The tube outside dia is 25 mm. 50 tubes of 1 m length are used. Assume σ = 28 × 10⁻³ N/m, Cₛf = 0.013, n = 1\na) Determine heat flux of the boiling process [watts/m²]\nb) Determine the evaporation rate of ammonia [kg/s]\nc) Determine critical heat flux [watts]",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP3 (1)_Perpan_Essay_2024.jpg](https://drive.google.com/file/d/1j7yxKsmPS1af4F3uB3T4Ew7jqJWGOHof/view), halaman 1.",
      "Tabel sifat amonia bermasalah dan tidak menyertakan konduktivitas atau Prandtl. Jawaban tidak boleh dipaksa menjadi angka tunggal."
    ]
  },
  "ht-2024-e3-q2": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1j7yxKsmPS1af4F3uB3T4Ew7jqJWGOHof/view",
      "file": "UP3 (1)_Perpan_Essay_2024.jpg",
      "pages": [
        1
      ],
      "original": "2. [30 minutes] The condenser of a steam power plant contains N = 1000 brass tubes (kₜ = 110 W/m K), each of inner and outer diameters, Dᵢ = 25 mm and Dₒ = 27 mm, respectively. Steam condensation on the outer surfaces of the tubes is characterized by a convection coefficient of hₒ = 10,000 W/m²·K.\na. Determine the type of the heat exchanger suitable for the condenser and explain why.\nb. If cooling water is pumped through the condenser tubes at ṁc = 400 kg/s, what is the overall heat transfer coefficient Uₒ based on the outer surface area of a tube? Properties of the water may be approximated as μ = 9.60 × 10⁻⁴ N·s/m², k = 0.6 W/m·K, and Pr = 6.6.\nc. If the length of the pipes is L = 10 m, condensation temperature T꜀ = 37°C, and cooling water temperature enters at T꜀ᵢ = 30°C, determine heat transfer q from the condensed steam (Assume F = 1 for the ΔTₗₘ).\nProperties: water: cₚ = 4180 J/kg·K, μ = 9.6 × 10⁻⁴ N·s/m², k = 0.60 W/m·K, Pr = 6.6. Saturated steam: Tₛₐₜ = 310 K, hfg = 2414 × 10³ J/kg.",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP3 (1)_Perpan_Essay_2024.jpg](https://drive.google.com/file/d/1j7yxKsmPS1af4F3uB3T4Ew7jqJWGOHof/view), halaman 1."
    ]
  },
  "ht-2024-e4-q1": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1I6eSs2KatMxC8Ah1-aRM6_4Sl2B6eagg/view",
      "file": "UP4 (1)_Perpan_Essay_2024.jpg",
      "pages": [
        1
      ],
      "original": "1. [30 minutes] A long, thin-walled horizontal tube 100 mm in diameter is maintained at 120°C by the passage of steam through its interior (see the schematic). A radiation shield is installed around the tube, providing an air gap of 10 mm between the tube and the shield, and reaches a surface temperature of 35°C. The tube and shield are diffuse, gray surfaces with emissivities of 0.80 and 0.10, respectively.\na. Draw the radiation network to calculate the total radiation resistance.\nb. What is the radiant heat transfer from the tube per unit length?",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP4 (1)_Perpan_Essay_2024.jpg](https://drive.google.com/file/d/1I6eSs2KatMxC8Ah1-aRM6_4Sl2B6eagg/view), halaman 1."
    ],
    "examFigures": [
      {
        "src": "/exam-figures/ht-2024-e4-q1.svg",
        "alt": "Tube at 120°C with D₁ = 100 mm and ε₁ = 0.8; shield at 35°C with D₂ = 120 mm and ε₂ = 0.1; an air gap separates the shield from the tube.",
        "page": 1
      }
    ]
  },
  "ht-2024-e4-q2": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1I6eSs2KatMxC8Ah1-aRM6_4Sl2B6eagg/view",
      "file": "UP4 (1)_Perpan_Essay_2024.jpg",
      "pages": [
        1
      ],
      "original": "[30 minutes] A steel component is to be surface hardened by packing it in a carbonaceous material in a furnace at 1500 K. Initial carbon content is 0.012 percent by mass. The diffusion coefficient of carbon in steel is strongly temperature dependent, and at the furnace temperature it is given to be Dₐᵦ = 7.2 × 10⁻¹² m²/s. The mass fraction of carbon at the exposed surface of the steel part is maintained at 0.011 by the carbon-rich environment in the furnace. If the hardening process is to continue until the mass fraction of carbon at a depth of 0.7 mm is raised to 0.032 percent, determine how long the part should be held in the furnace. Hint: Consider the material as a semi-infinite media",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP4 (1)_Perpan_Essay_2024.jpg](https://drive.google.com/file/d/1I6eSs2KatMxC8Ah1-aRM6_4Sl2B6eagg/view), halaman 1."
    ]
  },
  "ht-2024-mc1-q5": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        2
      ],
      "original": "5\nOne Dimensional Conduction without heat generation of cylinder (3 Points)\n\nAt the critical radius of insulation, the heat transfer will reach maximum.\n\nThe thermal resistance of the composite cylinder can be calculated by adding each layer.\n\nThermal resistance will be linearly proportional to the radius of the cylinder.\n\nThe radius of electric wire insulation should be less than the critical radius because it will produce lower heat transfer.",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 2."
    ]
  },
  "ht-2024-mc1-q6": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        2
      ],
      "original": "6\nWhen conduction heat flux through a surface is 100 watt/m², what is the temperature of the surface when convection coefficient is 10 W/m².K and the ambient temperature is 20°C. (3 Points)\n\n50°C\n\n45°C\n\n40°C\n\n30°C",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 2."
    ]
  },
  "ht-2024-mc1-q7": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        2
      ],
      "original": "7\nIn the case of extended surfaces (3 Points)\n\nFin effectiveness is the ratio of heat transfer with fin to the maximum heat transfer with fin\n\nThe maximum heat transfer will occur when the temperature of the fin surface is the same as the base surface temperature.\n\nThe cross-section area of the fin is normally small, so we can neglect the heat transfer of the tip of the fin\n\nFin is used to enhance the heat transfer due to its high conductivity",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 2.",
      "Opsi C dan D menyederhanakan syarat desain."
    ]
  },
  "ht-2024-mc1-q8": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        2
      ],
      "original": "8\nThe most effective way to reduce the temperature drop in a heat generating solid is to (2 Points)\n\nreduce the thermal conductivity\n\nreduce the convection coefficient on the surface\n\nreduce the linear dimension\n\nreduce the heat generation rate.",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 2."
    ]
  },
  "ht-2024-mc1-q9": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        3
      ],
      "original": "9\nWhen a cold metal piece is left to heat in a furnace, the time rate of heating of the outer layer will be (3 Points)\n\nslower at start and faster near the end\n\nfaster at start and slower near the end\n\nthis will depend on the material.\n\nboth rates will be the same",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 3."
    ]
  },
  "ht-2024-mc1-q10": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        3
      ],
      "original": "10\nWhich is the best material used to be conductor? (2 Points)\n\nsilver\n\ndiamond\n\ncopper\n\ngold",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 3."
    ]
  },
  "ht-2024-mc1-q11": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        3
      ],
      "original": "11\nTemperature distribution inside a wall where conduction occurs with heat generation is: (2 Points)\n\nlogarithmic\n\nparabolic\n\nexponential\n\nlinear",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 3."
    ]
  },
  "ht-2024-mc1-q12": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        3
      ],
      "original": "12\nThe following laws state the heat transfer rate (3 Points)\n\nFourier's Law\n\nStephan Boltzmann's Law\n\nNewton's Cooling Law\n\nWien's Law",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 3."
    ]
  },
  "ht-2024-mc1-q13": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        4
      ],
      "original": "13\nOverall surface efficiency of a finned-surface depend on: (2 Points)\n\nthe fin efficiency\n\nthe material of the surface\n\nnumber of fins used\n\nthe dimension of the fins",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 4.",
      "Arti “bahan permukaan” perlu mencakup bahan sirip."
    ]
  },
  "ht-2024-mc1-q14": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        4
      ],
      "original": "14\nA composite wall is made of two layers of 0.3 m and 0.15 m thickness with surfaces held at 600°C and 20°C respectively. If the conductivities are 20 and 50 W/m K, determine the heat conducted. (4 Points)\n\n32 kW/m²\n\n25 kW/m²\n\n20 kW/m²\n\n37 kW/m²",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 4."
    ]
  },
  "ht-2024-mc1-q15": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        4
      ],
      "original": "15\nThe heat conduction problem in hollow cylinder can be considered as one dimensional if the following conditions are met (3 Points)\n\nThe cylindrical coordinate system is used\n\nthere is no convection heat transfer on the inner and outer surfaces of the cylinder\n\nuniform temperature in the inner and outer cylinder\n\nthe heat transfer from the tips of the cylinder to the surrounding is neglected",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 4."
    ]
  },
  "ht-2024-mc1-q16": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        4
      ],
      "original": "16\nHeat is transfer by convection if (2 Points)\n\nenergy transfer is due to random molecular motion (diffusion)\n\nenergy is transferred by electromagnetic wave\n\nenergy transfer is due to random molecular motion (diffusion) follow by macroscopic motion of fluid\n\nenergy transfer is due to random molecular motion (diffusion) follow by molecular motion of fluid",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 4."
    ]
  },
  "ht-2024-mc1-q17": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        5
      ],
      "original": "17\nThe correct expression for Conduction Shape Factor (S): (3 Points)\n\n$S_{wall}=\\frac{A}{L}$\n\n$S=\\frac{\\textit{heatflux}}{\\textit{temperature difference}}$\n\n$S=\\frac{1}{R_{th}k}$\n\n$S=2\\pi r;$ *for all shape*",
      "originalLanguage": "en",
      "originalStatus": "verified",
      "originalFormat": "markdown"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 5."
    ]
  },
  "ht-2024-mc1-q18": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        5
      ],
      "original": "18\nThe nature of heat transfer by conduction are as follow: (2 Points)\n\nheat is dissipated by collision between atoms or molecules of the medium.\n\nheat is dissipated through a moving medium\n\nheat is also transferred by electromagnetic wave\n\nheat is transferred through a stationary medium.",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 5.",
      "Konduksi juga hadir di dalam fluida yang bergerak."
    ]
  },
  "ht-2024-mc1-q19": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        5
      ],
      "original": "19\nPlease select the correct statement(s) of Graphical Method in solving two-dimensional conduction problem (2 Points)\n\nThe important requirement is that the isothermal and adiabatic intersecting lines should form curvilinear squares\n\nThe orthogonality of adiabtic and isothermal lines help in plotting orthogonal squares\n\nThe method consists of plotting by trial, constant temperature contours and constant heat flow paths, using the boundary conditions as the initial guide\n\nthe isothermals lines should be perpendicular to the adiabatic surfaces",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 5."
    ]
  },
  "ht-2024-mc1-q20": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        5
      ],
      "original": "20\nThe thermal contact conductance at the interface of two 1-cm-thick aluminum plates is measured to be 10,000 W/m²·°C. The thickness of the aluminum plate (237 W/m K) whose thermal resistance is equal to the thermal resistance of the interface between the plates is (4 Points)\n\n2.37 cm\n\n237 mm\n\n0.237 m\n\n2.37 mm",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 5."
    ]
  },
  "ht-2024-mc1-q21": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        6
      ],
      "original": "21\n2-D steady Heat Equation requires (2 Points)\n\n1 boundary condition\n\n6 boundary conditions\n\n4 boundary conditions\n\n5 boundary conditions\n\n2 boundary conditions\n\n3 boundary conditions",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 6."
    ]
  },
  "ht-2024-mc1-q22": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        6
      ],
      "original": "22\nCorrect statement(s) of radiation heat transfer on opaque surface: (3 Points)\n\nRadiosity is radiation that come out from the surface consiting of emission and reflection\n\nPart of irradiation will be absorbed\n\nPart of irradiation will be transmitted\n\nPart of irradiation will be reflected",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 6."
    ]
  },
  "ht-2024-mc1-q23": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        6
      ],
      "original": "23\nDerivation of dissipation heat transfer equation gives this expression: d²T/dx² = 0. This means it is applied for: (3 Points)\n\n1D conduction heat transfer.\n\nno heat generation inside the conduction medium\n\nsteady state conduction heat transfer\n\ntransient conduction heat transfer",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 6."
    ]
  },
  "ht-2024-mc1-q24": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        7
      ],
      "original": "24\nIn case of selecting 3 thermal insulation layers with the same thickness, if we want to get lowest heat loss and k1 > k2 > k3, then which is good arrangement used if order from inner to outer? (3 Points)\n\nk2: k1: k3\n\nk1: k2: k3\n\nk3: k2: k1\n\nk2: k3: k1\n\nk1: k3: k2\n\nk3: k1: k2",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 7.",
      "Geometri tidak tercantum pada soal; jawaban tunggal memerlukan asumsi silinder atau bola."
    ]
  },
  "ht-2024-mc1-q25": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        7
      ],
      "original": "25\nThe thermal resistance of a wall with a heat generator is: (2 Points)\n\n0\n\n1/hA\n\nL/kA\n\nqdot + L/hA\n\nnone of these\n\nk/LA + 1/qdot",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 7.",
      "Soal tidak menjelaskan apakah sumber kalor boleh dimodelkan terpisah dari hambatan."
    ]
  },
  "ht-2024-mc1-q26": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        7
      ],
      "original": "26\nConduction heat transfer can be analyzed using Fourier's law, at which: (2 Points)\n\nthe direction of heat is always perpendicular to isothermal surface\n\nthe direction of heat is always parallel to isothermal surface.\n\nthermal conductivity can be determined\n\nheat generation can be calculated",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 7."
    ]
  },
  "ht-2024-mc1-q27": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        8
      ],
      "original": "27\nHeat transfer by convection is calculated using Newton's law of cooling, at which: (2 Points)\n\nthe heat transfer rate is inversely proportional to the convection heat transfer coefficient\n\nthe heat transfer rate is proportional to the heat transfer surface area\n\nthe heat transfer rate is depend on temperature different between the surface and the moving medium\n\nthe heat transfer rate is proportional to the convection heat transfer coefficient",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 8."
    ]
  },
  "ht-2024-mc1-q28": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        8
      ],
      "original": "28\nThe correct statement of Conduction Shape Factor (3 Points)\n\nThe ratio of number of flow path to the number of temperature interval resulted from graphical method\n\nThe ratio of the number of temperature interval to number of flow path resulted from graphical method\n\nThe ratio of number of flow path to the number of temperature interval resulted from graphical method multiply by the depth of media perpendicular to the paper.\n\nFor several geometry of media the shape factors has been determined and listed in several text books",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 8."
    ]
  },
  "ht-2024-mc1-q29": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        8
      ],
      "original": "29\nChoose the correct statement or statements (3 Points)\n\nthe thermal conductivity of insulating solids increase with temperature\n\nthe thermal conductivity of gases decreases with temperature\n\nThe thermal conductivity of good electrical conductors or generally low\n\nThe thermal conductivity variation is of low percentage in gases as compared to solids",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 8.",
      "Pernyataan A merupakan kecenderungan bahan insulasi yang umum, bukan aturan universal."
    ]
  },
  "ht-2024-mc1-q30": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        8
      ],
      "original": "30\nElectrical cord from copper is wrapped with insulation. Convection coefficient around the cord is 10 W/m² K. If the cord diameter is 3 mm and thermal conductivity of the insulation is 0.05 W/m K, which is best choice for thickness of the insulation? (4 Points)\n\n3.5 mm\n\n7.5 mm\n\n5 mm\n\n2 mm",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 8.",
      "Tujuan “terbaik” diasumsikan menjaga kawat tetap dingin melalui pembuangan kalor maksimum."
    ]
  },
  "ht-2024-mc1-q31": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        9
      ],
      "original": "31\nThe nodal difference equation can be derived by (3 Points)\n\nsolving the Laplace's Equation\n\nthe differential equation is converted to difference equation\n\nBalance energy applied to the whole media\n\nThe total heat flow through the surfaces into the volume containing the node is equated to zero",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 9."
    ]
  },
  "ht-2024-mc1-q32": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        9
      ],
      "original": "32\nOne dimensional steady state conduction with heat generation (3 Points)\n\nIn the case of a wall with symmetric boundary conditions, we split the wall in half, and at the midplane surface, the boundary condition is an adiabatic surface.\n\nWe still can use Ohm law as analogy\n\nIn the case of a Wall with symmetric boundary conditions, the temperature peak will occur in the middle of the Wall.\n\nTemperature distribution in the wall will follow the nonlinear equation",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 9."
    ]
  },
  "ht-2024-mc1-q33": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        9
      ],
      "original": "33\nArH: Two-dimensional conduction without heat generation steady state (3 Points)\n\n$q_{(m,n+1)\\to(m,n)}=k\\left\\{\\frac{\\Delta y}{2}\\right\\}\\left\\{\\frac{\\{T_{m+1,n}-T_{m,n}\\}}{\\Delta x}\\right\\}$\n\n$q_{(m,n-1)\\to(m,n)}=k\\left\\{\\frac{\\Delta y}{2}\\right\\}\\left\\{\\frac{\\{T_{m,n-1}-T_{m,n}\\}}{\\Delta x}\\right\\}$\n\n$q_{(m,n+1)\\to(m,n)}=k\\left\\{\\frac{\\Delta x}{2}\\right\\}\\left\\{\\frac{T_{m,n+1}-T_{m,n}}{\\Delta y}\\right\\}$\n\n$q_{\\infty\\to(m,n)}=\\frac{h\\Delta x}{2}\\{T_{\\infty}-T_{m,n}\\}+\\frac{h\\Delta y}{2}\\{T_{\\sim}-T_{m,n}\\}$",
      "originalLanguage": "en",
      "originalStatus": "verified",
      "originalFormat": "markdown"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 9.",
      "Sumber tidak menetapkan grid persegi; opsi A juga memiliki indeks yang tidak konsisten."
    ],
    "examFigures": [
      {
        "src": "/exam-figures/ht-2024-mc1-q33.svg",
        "alt": "Finite-difference control volume at the concave edge, with four neighboring nodes, Δx and Δy, heat conduction and convection arrows.",
        "page": 9
      }
    ]
  },
  "ht-2024-mc1-q34": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        10
      ],
      "original": "34\nDiffusion occurs in (2 Points)\n\nForced Convection\n\nConduction\n\nRadiation\n\nFree Convection",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 10."
    ]
  },
  "ht-2024-mc1-q35": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        10
      ],
      "original": "35\nUsing Ohm's law, the analogy are as follow: (2 Points)\n\nThe thermal resistance is analogous to the electrical resistance.\n\nThe rate of heat transfer is analogous to electric current.\n\nThe temperature difference is analogous to the difference in electrical potential.\n\nThe rate of heat transfer is analogous to the difference in electrical potential.",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 10."
    ]
  },
  "ht-2024-mc1-q36": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        10
      ],
      "original": "36\nWhich is (are) correct statement? (3 Points)\n\nthe overall effectiveness of a finned surface differs from the effectiveness of a single fin\n\nNone of the option is correct\n\nthe addition of fins actually decrease heat transfer from a surface.\n\nthe fins enhance heat transfer from a surface",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 10."
    ]
  },
  "ht-2024-mc1-q37": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        10
      ],
      "original": "37\nSurface heat balance can be used to: (2 Points)\n\ndetermine the convection heat transfer coefficient through calculation of heat transfer by conduction.\n\ndetermine conduction heat rate through calculation of heat transfer by convection.\n\nsurface emissivity of a body.\n\ncalculate surface temperature when ambient temperature is known.",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 10."
    ]
  },
  "ht-2024-mc1-q38": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        11
      ],
      "original": "38\nWhich is/are a good property for an insulating material that can warp electrical cord? (3 Points)\n\nHigh thermal conducttivity\n\nHigh electric resistance\n\nLow thermal conductivity\n\nLow electric resistance",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 11.",
      "Soal tidak menyebut apakah panas harus dibuang atau dihambat."
    ]
  },
  "ht-2024-mc1-q39": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        11
      ],
      "original": "39\nFor plane wall with heat generation with unsymmetrical surface temperature: (2 Points)\n\nthere will be no maximum temperature occur in the plane\n\nthe maximum temperature occur in the place at certain position\n\nthe maximum temperature occur in the middle of the wall\n\nthere is no heat transfer in the middle of the wall",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 11."
    ]
  },
  "ht-2024-mc1-q40": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        11
      ],
      "original": "40\nTwo-dimensional steady-state conduction with *q_dot heat generated per volume* (3 Points)\n\n$q_{gen}=q_{dot}\\{\\Delta x\\Delta y\\}$\n\n$q_{m-1,n\\to m,n}=k\\frac{\\Delta y}{2}\\left\\{\\frac{T_{m-1,n}-T_{m,n}}{\\Delta x}\\right\\}$\n\n$q_{conv}=h\\,(\\Delta x+\\Delta y)\\,T_\\infty-T_{m,n}$\n\n$\\frac{\\partial^2T}{\\partial x^2}+\\frac{\\partial^2T}{\\partial y^2}+\\frac{q_{dot}}{k}=0$",
      "originalLanguage": "en",
      "originalStatus": "verified",
      "originalFormat": "markdown"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 11."
    ],
    "examFigures": [
      {
        "src": "/exam-figures/ht-2024-mc1-q40.svg",
        "alt": "Two-dimensional conduction corner with a corner control volume and two adjacent nodes, in contact with a fluid at T∞ and convection coefficient h.",
        "page": 11
      }
    ]
  },
  "ht-2024-mc1-q41": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        12
      ],
      "original": "41\nHeat transfer by convection is occurred at: (2 Points)\n\nboth the inside and the surface of a body\n\nthe inside of a stationary medium\n\nthe surface of a body\n\nthe inside of a moving medium",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 12.",
      "Kata “benda” dan cakupan “konveksi” pada sumber tidak didefinisikan."
    ]
  },
  "ht-2024-mc1-q42": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
      "file": "UP1_Perpan_PG_2024.pdf",
      "pages": [
        12
      ],
      "original": "42\nOne dimensional conduction heat transfer means (2 Points)\n\nassuming that the temperature difference occurs in one direction only\n\nthe shape of media is one dimension\n\nonly one mode of heat transfer occurs in media\n\noccur in Cartesian coordinate system only",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP1_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view), halaman 12."
    ]
  },
  "ht-2024-mc2-q5": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        2
      ],
      "original": "5\nthe correct statements (2 Points)\n\nThe velocity boundary layer always occurs at the surface.\n\nThe thermal boundary layer always grows from the leading edge.\n\nThe thermal boundary layer occurs when convection takes place.\n\nThe velocity boundary layer occurs only in the laminar flow.",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 2."
    ]
  },
  "ht-2024-mc2-q6": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        2
      ],
      "original": "6\nInternal flow convection (2 Points)\n\nAn example of a constant uniform surface temperature is when the outer surface of the pipe is in contact with boiled water.\n\nIn the case of uniform surface heat flux, the surface temperature is uniform across the area.\n\nHeat transfer can be calculated only according to the conditions of the inlet and outlet, i.e., mass flow, specific heat of the fluid, and the temperature difference between the inlet and outlet.\n\nin the fully developed flow, the Nusselt number reaches the maximum value",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 2."
    ]
  },
  "ht-2024-mc2-q7": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        2
      ],
      "original": "7\nNusselt number is equal to the dimensionless ...............................gradient at the surface, (2 Points)\n\ntemperature\n\nnone of the option is correct\n\nmass concentration\n\nvelocity",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 2."
    ]
  },
  "ht-2024-mc2-q8": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        2
      ],
      "original": "8\nBiot >> 1 can be interpreted : (2 Points)\n\nThe conduction resistance is higher than the convection resistance\n\nThe conductivity is much higher than the convection coefficient\n\nThere is no certain meaning\n\nThe temperature difference across the body is very significant",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 2."
    ]
  },
  "ht-2024-mc2-q9": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        3
      ],
      "original": "9\nIn low Reynolds Number flow across a cylinder, the local Nusselt number will be highest at (2 Points)\n\n90° from the stagnation point\n\nAt 135° from stagnation point.\n\nAt the stagnation point\n\nAt 80° from stagnation point",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 3."
    ]
  },
  "ht-2024-mc2-q10": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        3
      ],
      "original": "10\nThe correct statement regarding the hydrodynamic conditions of a laminar fluid flowing in a conduit (3 Points)\n\nThere is an entrance length follow by fully developed region\n\nThe length of entrance region depends on the Reynolds Number\n\nIn the fully developed region the speed of the fluid is uniform\n\nIn fully developed region the fluid speed does not change along the conduit",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 3."
    ]
  },
  "ht-2024-mc2-q11": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        3
      ],
      "original": "11\nTo make a thermocouple to respond quickly (2 Points)\n\ndensity should be very small\n\nthe wire diameter should be large\n\nconvective heat transfer coefficient should be high\n\nspecific heat should be high.",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 3."
    ]
  },
  "ht-2024-mc2-q12": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        3
      ],
      "original": "12\nChoose the correct statements: (3 Points)\n\nShear stress inside a velocity boundary layer is zero.\n\nShear stress inside a velocity boundary layer is not zero.\n\nBoundary layer thickness is defined as y value when U/U_infinity = 0.99\n\nFor an external flow, boundary layer thickness always grows.",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 3."
    ]
  },
  "ht-2024-mc2-q13": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        4
      ],
      "original": "13\nIMA: Air flows at a velocity u = 5 m/s over a flat plate of length L = 1 m. The hydrodynamic boundary layer occurs at the position: (3 Points)\n\n0.25 m from the front edge.\n\n0.50 m from the front edge.\n\n0.75 m from the front edge.\n\n1 m from the front edge.",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 4."
    ]
  },
  "ht-2024-mc2-q14": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        4
      ],
      "original": "14\nCorrect statements about laminar and turbulent boundary layers in fluid flow over a flat plate (3 Points)\n\nThe change from laminar to turbulent occurs at a fluid speed of 5 m/s\n\nThe length of the laminar boundary layer can be calculated from the critical Reynolds Number 5 x 10⁵\n\nThe heat transfer coefficient of the turbulent boundary layer is greater than that of the laminar boundary layer\n\nTo determine the average heat transfer coefficient throghout the plate, it should not have to take into account the laminar boundary layer",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 4."
    ]
  },
  "ht-2024-mc2-q15": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        4
      ],
      "original": "15\nIn a process water at 30°C flows over a plate maintained at 10°C with a free stream velocity of 0.3 m/s. The hydrodynamic boundary layer thickness is: .......................... if the property values are kinematic viscosity = 1.006 × 10⁻⁶ m²/s, thermal conductivity = 0.5978 W/m K, and Prandtl number = 7.02 (4 Points)\n\n9.16 mm\n\nnone of the option is correct\n\n3.73 mm\n\n13.25 mm",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 4.",
      "Posisi pengukuran tidak tersedia pada naskah sumber."
    ]
  },
  "ht-2024-mc2-q16": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        4
      ],
      "original": "16\nThe critical Reynolds number for flow over a flat plate is 5 x 10⁵. If Reynolds number at the trailing edge of a flat plate is 6 x 10⁵, it means (2 Points)\n\nthe flow is laminar along the plate\n\nthe flow is turbulent along the plate\n\nthe flow is turbulent up to a certain distance, then the flow becomes laminar\n\nthe flow is laminar up to a certain distance, then the flow becomes turbulent",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 4."
    ]
  },
  "ht-2024-mc2-q17": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        5
      ],
      "original": "17\nFrom the temperature profile inside a boundary layer, convection heat transfer coefficient can be calculated from: (3 Points)\n\nthe maximum temperature\n\ntemperature gradient at the surface\n\nheat balance between conduction and convection at the surface\n\nthe boundary layer thickness",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 5."
    ]
  },
  "ht-2024-mc2-q18": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        5
      ],
      "original": "18\nCooling rate in quenching process: (2 Points)\n\nSinusoidal cylle\n\nconstant\n\ndecrease\n\nIncrease",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 5.",
      "Jawaban C memerlukan asumsi koefisien konveksi tetap tanpa perubahan rejim pendidihan."
    ]
  },
  "ht-2024-mc2-q19": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        5
      ],
      "original": "19\nWater flows at a velocity u = 1 m/s over a flat plate of length L = 1 m. Consider two cases, one for which the water temperature is approximately 300 K (density = 997 kg/m³, dynamic viscosity = 855 x 10⁻⁶ N s/m²), If the flat plate has uniform temperature of 350 K), where is the lowest heat transfer position? (4 Points)\n\n0.19 m from the front edge.\n\n0.35 m from the front edge\n\n0.43 m from the front edge\n\nNone of the options is correct",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 5."
    ]
  },
  "ht-2024-mc2-q20": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        6
      ],
      "original": "20\nHeat transfer rate (2 Points)\n\nwill depend only on the fluid\n\nwill be lower in laminar flow\n\nwill depend on thermal properties\n\nwill be higher in turbulent flow\n\nwill depend only on viscosity",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 6."
    ]
  },
  "ht-2024-mc2-q21": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        6
      ],
      "original": "21\nHeating or Cooling of earth surface can be analysed using (2 Points)\n\nInfinite Cylinder\n\nInfinite slab model\n\nSemi infinite slab model\n\nlumped parameter model",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 6."
    ]
  },
  "ht-2024-mc2-q22": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        6
      ],
      "original": "22\nSemi infinite model can be adopted when (3 Points)\n\nconvection boundary on the surface\n\nshort time period\n\nheat diffusion is very slow\n\nthickness of the solid is very large",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 6."
    ]
  },
  "ht-2024-mc2-q23": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        6
      ],
      "original": "23\nSimilarity parameter(s) for convection boundary layer equation are: (3 Points)\n\nPrantl number for velocity boundary layer\n\nReynolds number for thermal boundary layer\n\nReynolds number for velocity boundary layer\n\nReynolds and Prantl numbers for thermal boundary layer",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 6."
    ]
  },
  "ht-2024-mc2-q24": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        7
      ],
      "original": "24\nTube bank is commonly used in shell-and-tube heat exchangers. In tube bank heat transfer will be highest: (2 Points)\n\nLinear arrangement with lower longitudinal pitch\n\nStaggered arrangement with lower longitudinal pitch.\n\nStaggered arrangement with equal pitch\n\nIn linear arrangement with square pitch",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 7.",
      "Tidak ada nilai jarak, Reynolds, atau kondisi pembanding daya pompa yang diberikan."
    ]
  },
  "ht-2024-mc2-q25": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        7
      ],
      "original": "25\nBlasius solution to the boundary layer equations can be applied for (2 Points)\n\nturbulent flow\n\nlaminar flow\n\nboth turbulent and laminar flow\n\nnone of the above answers is correct",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 7."
    ]
  },
  "ht-2024-mc2-q26": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        7
      ],
      "original": "26\nIn pipe flow, the average convection coefficient (2 Points)\n\nonly Reynolds and Prandtl numbers influence the convection coefficient and not the rough\n\nroughness affects only pressure drop and not the convection coefficient\n\nwill be higher in rough pipes\n\nwill be higher in smooth pipes",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 7.",
      "Rejim aliran dan besaran yang ditahan tetap tidak disebutkan pada sumber."
    ]
  },
  "ht-2024-mc2-q27": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        7
      ],
      "original": "27\nVelocity boundary layer development is generally characterized by the existence of zero fluid velocity (2 Points)\n\nat critical position\n\nat the boundary layer.\n\nat the surface.\n\nat the back edge",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 7."
    ]
  },
  "ht-2024-mc2-q28": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        8
      ],
      "original": "28\nFinite different approximation using implicit method: (2 Points)\n\nonly convergence when the grid space larger equal to the time step\n\nonly convergence when the grid space larger then the time step\n\nalways convergence regardless the time step and the grid space\n\nonly convergence when the time step larger then the grid space",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 8.",
      "Sumber mencampur istilah stabilitas dan konvergensi."
    ]
  },
  "ht-2024-mc2-q29": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        8
      ],
      "original": "29\nPrandtl number is (2 Points)\n\nratio of heat capacity to conduction\n\nratio of buoyant force to inertia force\n\nsignifies the temperature gradient at the surface\n\nratio of Molecular momentum diffusivity to thermal diffusivity",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 8."
    ]
  },
  "ht-2024-mc2-q30": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        8
      ],
      "original": "30\nThe lumped capacitance method valid for (2 Points)\n\nBiot number < 0.1\n\nnegligible temperature gradient inside a body\n\nFourier number > 0.2\n\nReynolds number < 0.1",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 8."
    ]
  },
  "ht-2024-mc2-q31": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        8
      ],
      "original": "31\nSemi infinite model can be adopted when (3 Points)\n\nThin solid material\n\nheat diffusion is very slow\n\nthickness of the solid is very large\n\nshort time period",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 8."
    ]
  },
  "ht-2024-mc2-q32": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        9
      ],
      "original": "32\nIn the case of external flow convection (2 Points)\n\nlaminar flow is preferred for convective heat transfer\n\nthe turbulence flow will enhance the convection heat transfer\n\nThe convection coefficient varies across the surface\n\nonly turbulence flow occurs",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 9."
    ]
  },
  "ht-2024-mc2-q33": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        9
      ],
      "original": "33\nFor thermal boundary layer (2 Points)\n\nThe heat transfer coefficient is obtained from the energy balance on the fluid layer attached to the surface\n\nThe temperature of the fluid attached to the surface is the same as the surface temperature\n\nThe heat transfer coefficient is directly proportional to the velocity gradient on the surface\n\nThe largest temperature gradient is found at the border of thermal boundary",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 9."
    ]
  },
  "ht-2024-mc2-q34": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        9
      ],
      "original": "34\nTransient heat transfer (3 Points)\n\nSpatial effects must be considered when the temperature difference across the body is significant.\n\nIn the case of a plane wall with symmetrical convection over both sides, the maximum temperature will occur at the midplane.\n\nWhen a semi-infinite body has a constant surface temperature as the boundary conditions, the surface temperature will change over time.\n\nIn the case of Biot number less than 0.1, the transient heat transfer can not be calculated using approximation solution.",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 9.",
      "Sumber tidak menyebut pendinginan pada opsi B; pernyataan itu bukan aturan umum untuk pemanasan."
    ]
  },
  "ht-2024-mc2-q35": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        9
      ],
      "original": "35\nBiot number may be interpreted as a ratio of thermal resistance between: (2 Points)\n\nconvection thermal resistance to conduction thermal resistance.\n\nradiation thermal resistance to convection thermal resistance.\n\nconduction thermal resistance to convection thermal resistance.\n\nconduction thermal resistance to radiation thermal resistance.",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 9."
    ]
  },
  "ht-2024-mc2-q36": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        10
      ],
      "original": "36\nThe correct statement is about the convection heat transfer coefficient on a flat plate (3 Points)\n\nThe average value can be obtained by integrating the local heat transfer coefficient function\n\nThe value changes with position\n\nThe value is constant and uniform throughout the surface\n\nThe local heat transfer coefficient is obtained from surface temperature measurements only",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 10."
    ]
  },
  "ht-2024-mc2-q37": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        10
      ],
      "original": "37\nFluid flow in an annulus plays important role in double pipe heat exchanger. A hydraulic diameter in the annulus is (2 Points)\n\nperimeter of the annulus.\n\naverage value of the outer and the inner diameters of the annulus.\n\naverage value of outer and inner diameters of the annulus.\n\ndifference value of the outer diameter and the inner diameters of the annulus.",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 10."
    ]
  },
  "ht-2024-mc2-q38": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        10
      ],
      "original": "38\nCompare to laminar flow, temperature gradient at the surface for turbulence flow is: (2 Points)\n\nthe same for laminar flow\n\ntwice of the laminar flow\n\nsteeper then for laminar flow\n\nflatter then for laminar flow",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 10."
    ]
  },
  "ht-2024-mc2-q39": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        10
      ],
      "original": "39\nBoundary layer similarity: can be applied in .............................................. (2 Points)\n\nmass transfer\n\nconduction heat transfer\n\nradiation heat transfer\n\nconvection heat transfer",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 10."
    ]
  },
  "ht-2024-mc2-q40": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        11
      ],
      "original": "40\nWhich is suitable of the process as shown in figure. (3 Points)\n\nheating\n\nheat generation\n\ncooling\n\nsteady state",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 11.",
      "Panah τ dan dua profil tidak memiliki label waktu numerik. Pembahasan mempertahankan kedua tafsir yang sesuai fisika."
    ],
    "examFigures": [
      {
        "src": "/exam-figures/ht-2024-mc2-q40.svg",
        "alt": "Two symmetric temperature profiles across a slab; time τ increases upward and x points right from the centerline.",
        "page": 11
      }
    ]
  },
  "ht-2024-mc2-q41": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        11
      ],
      "original": "41\nIn pipe flow, the average convection coefficient (2 Points)\n\nwill be higher in smooth pipes\n\nwill be higher in rough pipes\n\nRoughness affects only pressure drop and not the convection coefficient\n\nOnly Reynolds and Prandtl numbers influence the convection coefficient and not the roughness",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 11.",
      "Pernyataan ini mengasumsikan aliran turbulen dan laju aliran tetap."
    ]
  },
  "ht-2024-mc2-q42": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        11
      ],
      "original": "42\nFrom the Blasius solution to the boundary layer equations, we can (2 Points)\n\ncalculate the velocity gradient at the surface\n\ncalculate the convection heat transfer coefficient\n\ncalculate the boundary layer thickness\n\ncalculate the temperature gradient at the surface",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 11.",
      "Sumber tidak membedakan solusi Blasius hidrodinamik dari perluasan termalnya."
    ]
  },
  "ht-2024-mc2-q43": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        12
      ],
      "original": "43\nThe unidimensional parameter that can represent the time is (2 Points)\n\nNusselt number\n\nReynolds number\n\nBiot number\n\nFourier number",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 12."
    ]
  },
  "ht-2024-mc2-q44": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        12
      ],
      "original": "44\nHeating or Cooling of a road surface can be analyzed using (2 Points)\n\nlumped parameter model\n\nInfinite slab model\n\nSemi infinite slab model\n\nnone of the options is correct",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 12."
    ]
  },
  "ht-2024-mc2-q45": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        12
      ],
      "original": "45\nThe correct statement related to the velocity boundary layer in flow over a flat plate (3 Points)\n\nthe shear stress of fluid on the surface is the smallest\n\nThere is no shear stress in the fluid outside the boundary layer\n\nthe velocity of the fluid at outside the boundary layer is zero\n\nA point at the boundary layer line is at position where the fluid velocity i s equal to 0.99 of free velocity",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 12."
    ]
  },
  "ht-2024-mc2-q46": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
      "file": "UP2_Perpan_PG_2024.pdf",
      "pages": [
        12
      ],
      "original": "46\nEffect of entry region in a laminar internal flow convection will be significant to average convection coefficient when (2 Points)\n\nlow Reynolds number\n\nshorter pipe\n\nlarger diameter of inner diameter pipe\n\nlonger ppe",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP2_Perpan_PG_2024.pdf](https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view), halaman 12.",
      "Kondisi pembanding untuk perubahan diameter tidak disebutkan pada sumber."
    ]
  },
  "ht-2025-e1-q1": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1uoZEBtg_B7RgQiviyGVS5TVTiTfHPuWY/view",
      "file": "UP 1 MS3103 Sem 1 20252026.pdf",
      "pages": [
        1
      ],
      "original": "1. [30 minutes] Derive the temperature distribution equation in radial direction for a solid sphere with outer radius rₒ whose material generates heat per unit volume q̇, and its surface temperature is known as Tₒ in a steady condition, with constant hermal conductivity (k).",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 1 MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1uoZEBtg_B7RgQiviyGVS5TVTiTfHPuWY/view), halaman 1."
    ]
  },
  "ht-2025-e1-q2": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1uoZEBtg_B7RgQiviyGVS5TVTiTfHPuWY/view",
      "file": "UP 1 MS3103 Sem 1 20252026.pdf",
      "pages": [
        1
      ],
      "original": "2. [30 minutes] To reduce heat loss from steam flowing inside a thin-walled pipe with a diameter of 0.25 m and a length of 30 m, the outer surface of the pipe is covered with a square-shaped concrete casing (k = 1.4 W/m·K) with a side length of 0.5 m. The pipe centerline is located at the centerline of the casing. The steam temperature is 140°C, and the outer surface of the casing is exposed to air at 30°C with a convection coefficient of 36 W/m²·K.\na. Determine the 2D conduction thermal resistance from the steam to the casing surface.\nb. Draw the thermal circuit for this heat transfer problem.\nc. Determine the rate of heat loss from the steam to the air.",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 1 MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1uoZEBtg_B7RgQiviyGVS5TVTiTfHPuWY/view), halaman 1."
    ]
  },
  "ht-2025-e2-q1": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1NVVHbIPGmC-ce8lTFpwtAiYSrHFSnPrg/view",
      "file": "UP 2 MS3103 Sem 1 20252026.pdf",
      "pages": [
        1
      ],
      "original": "1. [30 minutes] Heat treatment of a fire brick is conducted in an oven. The brick of sizes 6 × 10 × 20 cm at 30°C is heated in a furnace at 1200°C with a convection coefficient of 80 W/m² K. Determine the centre and corner temperatures after 30 minutes. The brick properties: density = 2400 kg/m³; thermal conductivity = 1.9 W/m K; specific heat = 1130 J/kg K.",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1NVVHbIPGmC-ce8lTFpwtAiYSrHFSnPrg/view), halaman 1.",
      "Pendekatan satu suku pada lembar soal perlu diperiksa per arah. Pada arah 20 cm, syaratnya belum terpenuhi."
    ]
  },
  "ht-2025-e2-q2": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1NVVHbIPGmC-ce8lTFpwtAiYSrHFSnPrg/view",
      "file": "UP 2 MS3103 Sem 1 20252026.pdf",
      "pages": [
        1
      ],
      "original": "2. [30 minutes] Water flows inside an annulus pipe with inlet temperature 25°C and outlet temperature 95°C and the mass flow of water is 0.05 kg/s. The outer and inner diameter of pipe are 100 mm and 25 mm, respectively. If the flow is assumed to be fully developed, the outer pipe is insulated and the inner pipe temperature is 125°C, calculate \na. The length of pipe needed to achieve the temperature\nb. The total heat rate to the water\nc. The heat flux occurred on the inner pipe at outlet",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1NVVHbIPGmC-ce8lTFpwtAiYSrHFSnPrg/view), halaman 1."
    ]
  },
  "ht-2025-e3-q1": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1_Ir3C7bPrQ2nGNaD8e7hCLwhkxuxiXUf/view",
      "file": "UP 3 MS3103 Sem 1 20252026.pdf",
      "pages": [
        1
      ],
      "original": "1. [30 minutes] A vertical copper plate of height H = 0.7 m and width W = 0.4 m is immersed in a large hot water storage tank of water at atmospheric pressure. The water is initially at 80°C. The plate surface is maintained at a constant temperature of 115°C by an electric heater embedded inside. Assume the properties of water can be taken at an average temperature of 100°C.\na) Using a suitable correlation for laminar free convection over a vertical plate in water, estimate the average heat flux q″ for the initial water temperature of 80°C. [70%]\nb) If the plate temperature increases to 125°C, qualitatively explain how nucleate boiling would change the heat transfer rate compared to free convection. [15%]\nc) Explain why nucleate boiling is more efficient than free convection. [15%]",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 3 MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1_Ir3C7bPrQ2nGNaD8e7hCLwhkxuxiXUf/view), halaman 1.",
      "Soal meminta aliran laminar, tetapi bilangan Rayleigh hasil data tidak memenuhi syarat laminar."
    ]
  },
  "ht-2025-e3-q2": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1_Ir3C7bPrQ2nGNaD8e7hCLwhkxuxiXUf/view",
      "file": "UP 3 MS3103 Sem 1 20252026.pdf",
      "pages": [
        1
      ],
      "original": "2. [30 minutes] Water is used as a coolant for oil in a counterflow heat exchanger. The heat exchanger has a surface area of 28 m² and an overall heat transfer coefficient of 570 W/m²·K. The water enters the heat exchanger at 27°C, and the oil, with a specific heat of 2.1 kJ/kg K, enters at 82°C at a rate of 2.5 kg/s. Assuming the specific heat of water as 4.175 kJ/kg K, and if the oil leaves the heat exchanger at 38°C, calculate:\na) Effectiveness of the heat exchanger.\nb) Log mean temperature difference.\nc) The mass flow rate of water.\nd) Check if it is correct to assume Cₒᵢₗ as Cₘᵢₙ",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 3 MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1_Ir3C7bPrQ2nGNaD8e7hCLwhkxuxiXUf/view), halaman 1."
    ]
  },
  "ht-2025-e4-q1": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tzEa3DepbzytZP6xLnTQtyXOTFxh-cHA/view",
      "file": "UP 4 MS3103 Sem 1 20252026.pdf",
      "pages": [
        1
      ],
      "original": "1. [40 minutes]\nAn artificial thermal radiation source in the shape of a square with dimensions of 20 cm × 20 cm operates at a temperature of 1000 K and has an emissivity of 95%. The radiation is then directed using a rectangular reflective enclosure with dimensions of 20 cm × 30 cm on all four sides.\na. What is the amount of radiation emitted in the wavelength range of 4–7 mm?\nb. If the enclosure functions as a perfect reflector or reradiating surface, what is the amount of radiation exiting the enclosure?\nc. If the enclosure has a reflectivity of 95%, what is the amount of radiation exiting the enclosure?",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 4 MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tzEa3DepbzytZP6xLnTQtyXOTFxh-cHA/view), halaman 1.",
      "Satuan mm tampaknya salah cetak. Bagian (c) tidak menentukan suhu atau neraca energi dinding, dan sifat pantulan juga tidak disebut."
    ],
    "examFigures": [
      {
        "src": "/exam-figures/ht-2025-e4-q1.svg",
        "alt": "Reflective enclosure with an open square face, dimensions 20.00 × 20.00 and depth 30.00; the arrow Q points out through the opening.",
        "page": 1
      }
    ]
  },
  "ht-2025-e4-q2": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tzEa3DepbzytZP6xLnTQtyXOTFxh-cHA/view",
      "file": "UP 4 MS3103 Sem 1 20252026.pdf",
      "pages": [
        1
      ],
      "original": "2. [30 minutes] In a metal carburizing process, carbon atoms are transferred from a carbon-rich gas atmosphere to the surface of a steel plate, where they react and dissolve into the metal. Carbon transfer through the gas phase occurs by one-dimensional steady-state diffusion, followed by a first-order surface reaction at the metal surface. A flat steel plate is exposed to a carbon-containing gas. A stagnant gas film of thickness δ = 2 mm exists adjacent to the metal surface. Carbon concentration deep inside the steel is negligible.\nGiven data:\nCarbon concentration in the bulk gas: Cₐᵦ = 2.0 kmol/m³\nDiffusion coefficient of carbon in the gas phase: Dₐᵦ = 1.5 × 10⁻⁵ mol²/s\nThickness of the gas diffusion layer: δ = 2 × 10⁻³ m\nSurface carburizing reaction rate follows first-order kinetics: rₛ = 0.02Cₐ,ₛ\nCalculate the carbon flux into the steel surface (mol/m² · s).",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 4 MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tzEa3DepbzytZP6xLnTQtyXOTFxh-cHA/view), halaman 1.",
      "Satuan difusivitas pada lembar soal tidak konsisten. Perhitungan memakai m²/s dan koefisien reaksi 0.02 m/s."
    ]
  },
  "ht-2025-mc2-q5": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        1,
        2
      ],
      "original": "5\nThe local heat transfer coefficients for a plate with an entirely laminar boundary layer and another plate with a wholly turbulent boundary layer can be written as hlam = $395\\,x^{-0.5}$, hturb = $2330\\,x^{-0.2}$. Determine the length of the plate with the same heat transfer coefficient on both sides.\n\n0.27 m\n\n12.8 m\n\n0.012,8 m\n\n12.8 cm",
      "originalLanguage": "en",
      "originalStatus": "verified",
      "originalFormat": "markdown"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 1.",
      "Sumber menyebut “koefisien yang sama” tanpa kata “rata-rata”; pilihan jawaban menunjukkan bahwa rata-rata seluruh pelat yang dimaksud."
    ]
  },
  "ht-2025-mc2-q6": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        2
      ],
      "original": "6\nThe instantaneous heat flux at the surface of a semi-infinite solid (sudden temperature change) is:\n\nRemains constant\n\nIncreases with time\n\nDecreases with time\n\nDepends linearly on time",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "examFigures": [
      {
        "src": "/exam-figures/ht-2025-mc2-q6.svg",
        "alt": "q″(t) = k (Tₛ − Tᵢ) / √(π α t)",
        "page": 2
      }
    ],
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 2."
    ]
  },
  "ht-2025-mc2-q7": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        2
      ],
      "original": "7\nThe correct statement regarding the temperature difference between the channel walls and the average temperature of the fluid flowing in the channel is:\n\nLog Mean Temperature Difference is used as a temperature difference for the case of constant heat flux on the channel wall where the flow is fully developed.\n\nThe temperature difference always changes along the channel in both the case of constant heat flux and constant wall temperature.\n\nThe temperature difference no longer changes in the fully developed region for the case of constant heat flux applied on the channel wall.\n\nIf the temperature difference is constant along the channel then the Log Mean Temperature Difference is used.",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 2."
    ]
  },
  "ht-2025-mc2-q8": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        2,
        3
      ],
      "original": "8\nA constant Nusselt number (Nu = 3.66) applies for:\n\nFree convection in air\n\nLaminar flow with varying wall temperature\n\nLaminar flow with constant wall heat flux\n\nTurbulent flow with constant wall temperature",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 2.",
      "Keempat opsi sumber telah diperiksa; kondisi yang benar tidak tersedia."
    ]
  },
  "ht-2025-mc2-q9": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        3
      ],
      "original": "9\nIn three-dimensional transient heat conduction, the Laplacian term ∇²T physically represents:\n\nThe rate of convective heat transfer\n\nThe curvature of the temperature field\n\nThe amount of energy generated\n\nThe rate of heat storage",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 3."
    ]
  },
  "ht-2025-mc2-q10": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        3
      ],
      "original": "10\nIn forced convection, the main driving mechanism of fluid motion is:\n\nDensity difference due to heating\n\nExternal forces such as a fan or pump\n\nHydrostatic pressure difference\n\nChange in viscosity due to temperature",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 3."
    ]
  },
  "ht-2025-mc2-q11": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        3
      ],
      "original": "11\nThe velocity boundary layer thickness at a given distance from the leading edge (unheated part) is determined by:\n\nThe fluid velocity and viscosity\n\nThe temperature difference between plate and fluid\n\nThe thermal conductivity\n\nThe heat flux",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 3."
    ]
  },
  "ht-2025-mc2-q12": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        3,
        4
      ],
      "original": "12\nA Statement related to the velocity boundary layer in flow over a flat plate\n\nthe thickness of the boundary layer at a certain x position determined by distance from the surface to a point y where the fluid velocity = 0.99 free velocity\n\nthe smallest shear stress occurs on the surface\n\nthe velocity outside the boundary layer is zero\n\nhear stress outside the boundary layer can not be neglected",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 3."
    ]
  },
  "ht-2025-mc2-q13": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        4
      ],
      "original": "13\nThe correct statement on the Blasius Analysis\n\nthe values of velocities both in x and y direction at a point in the boundary layer cannot be calculated\n\nresulting exact solution for heat transfer coefficient, friction coefficient\n\ncannot be use to find shear stress on the surface\n\nexact value of local boundary layer thickness remain unknown",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 4.",
      "Kata “eksak” pada sumber harus dibatasi pada persamaan lapisan batas beserta asumsinya."
    ]
  },
  "ht-2025-mc2-q14": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        4
      ],
      "original": "14\nWhen Bi < 0.1, the solid body can be assumed:\n\nTo have uniform temperature throughout its volume\n\nTo be non-homogeneous\n\nTo have a significant temperature gradient\n\nTo have no temperature change",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 4."
    ]
  },
  "ht-2025-mc2-q15": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        4,
        5
      ],
      "original": "15\nWhich of the following statements about the lumped capacitance method, as illustrated in this Figure, is correct\n\nThe lumped capacitance method is valid for all Biot numbers.\n\nAt the 0.368 condition, the object's temperature has increased by 36.8% from the environment.\n\nAt the 0.368 condition, the object's temperature has decreased by 63.2% of the initial difference from the environment.\n\nAt the 0.368 condition, the object has reached thermal equilibrium with its surroundings.",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 4."
    ],
    "examFigures": [
      {
        "src": "/exam-figures/ht-2025-mc2-q15.svg",
        "alt": "Four normalized temperature curves, each intersecting θ/θᵢ = 0.368 at its own time constant.",
        "page": 4
      }
    ]
  },
  "ht-2025-mc2-q16": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        5
      ],
      "original": "16\nIn laminar internal flow, the velocity profile of the fluid is:\n\nUniform\n\nIrregular\n\nParabolic\n\nLinear",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 5.",
      "Sumber hanya menyebut “laminar internal”; bentuk parabola memerlukan geometri dan perkembangan yang dinyatakan pada pembahasan."
    ]
  },
  "ht-2025-mc2-q17": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        5
      ],
      "original": "17\nWhich of the following statements about the lumped capacitance method, as illustrated in this figure, are false?\n\nThe method is valid when the Biot number is much less than 1.\n\nThe lumped capacitance method assumes that the temperature within the solid is uniform at any instant during the transient process.\n\nThe lumped capacitance method can be applied to any solid, regardless of its size or thermal properties.\n\nThe method is based on the assumption that the resistance to conduction within the solid is much less than the resistance to convection at the surface.",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 5."
    ],
    "examFigures": [
      {
        "src": "/exam-figures/ht-2025-mc2-q17.svg",
        "alt": "A solid at its initial temperature is immersed in cooler liquid at t = 0. The detail shows energy stored and convection leaving the solid.",
        "page": 5
      }
    ]
  },
  "ht-2025-mc2-q18": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        5
      ],
      "original": "18\nFor fully developed laminar flow in a circular tube, the velocity at the wall is:\n\nMaximum\n\nMinimum (zero)\n\nEqual to the average velocity\n\nConstant throughout",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 5."
    ]
  },
  "ht-2025-mc2-q19": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        6
      ],
      "original": "19\nWhich of the following statements best describes the behaviour of convection heat transfer in external flow where both laminar and turbulent flow occur?\n\nThe transition from laminar to turbulent flow in external flow has no effect on the local Nusselt number or the heat transfer rate.\n\nThe local heat transfer coefficient remains constant along the entire surface, regardless of whether the flow is laminar or turbulent.\n\nFor external flow over a flat plate, the flow is laminar near the leading edge and may transition to turbulent flow further downstream, resulting in a sharp increase in the local heat transfer coefficient at the transition point.\n\nIn external flow over a flat plate, the flow is always laminar from the leading edge to the trailing edge, and turbulent flow never develops.",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 6."
    ]
  },
  "ht-2025-mc2-q20": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        6
      ],
      "original": "20\nA convection in the case of a coarse (rough) and smooth surface?\n\nA rough surface reduces the boundary layer thickness, which decreases the heat transfer rate.\n\nA smooth surface increases the thermal conductivity of the fluid, enhancing heat transfer.\n\nCoarse surfaces trap air pockets that insulate the surface and reduce convection.\n\nSurface roughness promotes earlier transition to turbulence, increasing convective heat transfer.",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 6."
    ]
  },
  "ht-2025-mc2-q21": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        6
      ],
      "original": "21\nThe temperature ratio [(Ts – T)/(Ts – T∞)] = y/0.0075 in a flow over a flat plate. If k = 0.03 W/m K, determine the value of the convective heat transfer coefficient.\n\n6 W/m² K\n\n1 W/m² K\n\n2 W/m² K\n\n4 W/m² K",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 6."
    ]
  },
  "ht-2025-mc2-q22": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        6,
        7
      ],
      "original": "22\nWhich of the following statements correctly describes how to calculate the total energy transfer during transient conduction in a plane wall\n\nThe total energy transfer is equal to the product of the wall thickness, thermal conductivity, and the time duration of conduction.\n\nThe total energy transfer is obtained by integrating the local heat flux over the surface and time, using the exact temperature distribution from the transient conduction solution.\n\nThe total energy transfer is constant and independent of the Biot number or Fourier number.\n\nThe total energy transfer is calculated by multiplying the heat transfer coefficient by the surface area and the initial temperature difference.",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 6."
    ]
  },
  "ht-2025-mc2-q23": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        7
      ],
      "original": "23\nWhich of the following statements is correct?\n\nIt provides the local Nusselt number for laminar flow over a flat plate and shows that it is proportional to the square root of the Reynolds number and the one-third power of the Prandtl number.\n\nItstates that the local Nusselt number is independent of the Reynolds and Prandtl numbers.\n\nIt is used to calculate the local Nusselt number for turbulent flow inside a circular tube.\n\nIt is valid for natural convection from a vertical plate.",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "examFigures": [
      {
        "src": "/exam-figures/ht-2025-mc2-q23.svg",
        "alt": "Nuₓ ≡ hₓ x/k = 0.332 Reₓ^(1/2) Pr^(1/3); Pr ≥ 0.6",
        "page": 7
      }
    ],
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 7."
    ]
  },
  "ht-2025-mc2-q24": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        7
      ],
      "original": "24\nWhich of the following statements best describes the definition of the maximum Reynolds number for staggered and aligned tube banks in external flow convection?\n\nFor an aligned tube bank, the maximum Reynolds number is calculated using the minimum pitch between tubes, while for a staggered tube bank it is calculated using the maximum pitch.\n\nThe maximum Reynolds number for an aligned tube bank is based on the velocity at the entrance to the first row, while for a staggered tube bank it is based on the velocity at the exit of the last row.\n\nThe maximum Reynolds number for a tube bank is always calculated using the minimum velocity in the free stream and the tube diameter, regardless of arrangement.\n\nFor both staggered and aligned tube banks, the maximum Reynolds number is defined using the maximum velocity of the fluid as it passes between the tubes and the tube diameter.",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 7."
    ]
  },
  "ht-2025-mc2-q25": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        7,
        8
      ],
      "original": "25\nThe Fourier number (Fo) represents the ratio of:\n\nRate of heat transfer to stored energy\n\nHeat conduction to thermal energy\n\nTime to characteristic length\n\nConduction to convection",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 7.",
      "Opsi sumber memakai istilah “heat conduction” tanpa menyebut energi selama waktu t."
    ]
  },
  "ht-2025-mc2-q26": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        8
      ],
      "original": "26\nThe correct statement about the hydrodynamic conditions of fluid flowing in a channel:\n\nThere is laminar and turbulent flow in the entrance region\n\nIn the fully developed area there is a fluid section whose velocity is uniform.\n\nIn the fully developed area the velocity changes along the channel.\n\nThere is an entrance and a fully developed area",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 8."
    ]
  },
  "ht-2025-mc2-q27": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        8
      ],
      "original": "27\nWhen a fluid flows over a flat plate, and at the leading-edge part has an unheated part, which boundary layer develops first at the leading edge?\n\nBoth develop simultaneously\n\nNo boundary layer develops\n\nVelocity boundary layer\n\nThermal boundary layer",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 8."
    ]
  },
  "ht-2025-mc2-q28": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        8
      ],
      "original": "28\nThe Biot number (Bi) indicates the ratio between:\n\nConduction and radiation heat transfer\n\nInternal conduction and external convection\n\nLatent heat and sensible heat\n\nStored energy and heat output",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 8."
    ]
  },
  "ht-2025-mc2-q29": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        9
      ],
      "original": "29\nThe convective heat transfer coefficient increases when:\n\nThe Reynolds number increases\n\nThermal conductivity of the fluid decreases\n\nFluid viscosity increases\n\nFluid velocity decreases",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 9.",
      "Soal perlu dibaca dalam konteks korelasi yang bergantung Re, bukan seluruh jenis konveksi."
    ]
  },
  "ht-2025-mc2-q30": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        9
      ],
      "original": "30\nAt the thermal boundary layer on a flat plate\n\nThe heat transfer coefficient is obtained from the energy balance on the fluid element inside the boundary layer\n\nThe heat transfer coefficient is directly proportional to the velocity gradient at the surface\n\nThe temperature of the fluid attached to the surface is the same as the surface temperature.\n\nThe largest temperature gradient is found at the border of thermal boundary layer adjacent to the free stream fluid",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 9."
    ]
  },
  "ht-2025-mc2-q31": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        9
      ],
      "original": "31\nIn case of external flow with the upstream region has the unheated part, the thermal boundary layer:\n\nIs thinner than the velocity boundary layer\n\nDoes not exist\n\nIs thicker than the velocity boundary layer\n\nIs the same as the velocity boundary layer",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 9.",
      "Sumber tidak menentukan lokasi pengamatan atau nilai Prandtl."
    ]
  },
  "ht-2025-mc2-q32": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        9,
        10
      ],
      "original": "32\nA boundary layer is formed because of:\n\nLaminar flow presence\n\nFriction between the fluid and the solid surface\n\nChange in potential energy\n\nPressure difference",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 9."
    ]
  },
  "ht-2025-mc2-q33": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        10
      ],
      "original": "33\nThe correct statement about laminar and turbulent boundary layers in fluid flow over a flat plate\n\nAt the same magnitude velocity, the velocity gradient at the surface in a laminar boundary layer is greater than that in a turbulent boundary layer.\n\nThe length of the laminar boundary layer can be calculated from the critical Reynolds number 5 x 10E+5\n\nThe heat transfer coefficient of the turbulent boundary layer is similar to the laminar boundary layer\n\nThe change from laminar to turbulent occurs at a speed of 5 m/s",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 10."
    ]
  },
  "ht-2025-mc2-q34": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        10
      ],
      "original": "34\nHeat transfer coefficient for fluid flow in a channel:\n\nThe value is constant throughout the channel\n\nThe value increases along the channel\n\nThe value is constant in the fully developed region if the flow is laminar.\n\nThe value decreases along the channel",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 10."
    ]
  },
  "ht-2025-mc2-q35": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        10
      ],
      "original": "35\nThe boundary conditions for a 3D transient conduction problem must specify:\n\nOnly the surface temperature\n\nEither temperature or heat flux at all boundaries\n\nThe gradient of temperature in one direction\n\nOnly the initial temperature",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 10."
    ]
  },
  "ht-2025-mc2-q36": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        10,
        11
      ],
      "original": "36\nFor external flow over a sphere, the average Nusselt number is often expressed as a function of:\n\nBiot and Fourier numbers\n\nReynolds and Prandtl numbers\n\nGrashof and Prandtl numbers\n\nMach and Weber numbers",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 10."
    ]
  },
  "ht-2025-mc2-q37": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        11
      ],
      "original": "37\nThe most correct statement is\n\nthere is no accumulation or reduction of energy inside the control volume.\n\nthere can be work and heat interactions across the control volume.\n\nthe state of matter inside the control volume varies with time\n\nthe rates of inflow and outflow of mass could be in different amount",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 11.",
      "Sumber tidak menjelaskan apakah volume kontrolnya tunak atau transien."
    ]
  },
  "ht-2025-mc2-q38": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        11
      ],
      "original": "38\nFor transient 3D conduction, which mathematical method is often used to obtain analytical solutions?\n\nSeparation of variables\n\nFinite element method\n\nRunge-Kutta method\n\nNewton-Raphson method",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 11."
    ]
  },
  "ht-2025-mc2-q39": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        11
      ],
      "original": "39\nGlass spheres of radius 2 mm at 600°C are to be cooled in an air stream at 30°C to a temperature of 80°C without any surface cracks. Estimate the maximum value of the convection coefficient so that the lumped capacitance method may be used. The property values are density = 2225 kg/m³, specific heat = 835 J/kg K, and thermal conductivity = 1.4 W/m K.\n\n280 W/m² K.\n\n140 W/m² K.\n\n210 W/m² K.\n\n70 W/m² K.",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 11."
    ]
  },
  "ht-2025-mc2-q40": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        12
      ],
      "original": "40\nThe temperature gradient in the fluid flowing over a flat plate\n\nwill be zero at the top of the boundary layer.\n\nwill be zero at the surface\n\nwill be positive at the surface\n\nwill be very steep at the surface",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 12."
    ]
  },
  "ht-2025-mc2-q41": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        12
      ],
      "original": "41\nA thermocouple can be made to respond quickly due to\n\nthe convective heat transfer coefficient should be high\n\nthe wire diameter should be large\n\nthe density should be very small\n\nthe specific heat should be high.",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 12."
    ]
  },
  "ht-2025-mc2-q42": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        12
      ],
      "original": "42\nThe correct statement about the thermal conditions of fluid flow in a channel:\n\nIt is said fully developed if the temperature profile no longer changes along the channel\n\nThe average temperature of the fluid remain constant along the channel\n\nThe temperature profile does not change if the channel wall temperature is constant.\n\nThe temperature profile is always changing along the channel.",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 12.",
      "Sumber menghilangkan kata “tak berdimensi”, sehingga A dan D perlu dibaca dengan hati-hati."
    ]
  },
  "ht-2025-mc2-q43": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        12,
        13
      ],
      "original": "43\nAir at 20°C flows over a surface at 80°C. The local heat flow was measured at a point of 1000 W/m². Estimate the temperature at a distance of 0.5 mm from the surface. The thermal conductivity of air can be taken as 0.02826 W/m K.\n\n54.6°C\n\n68.5°C\n\nNo option is correct\n\n62.3°C",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 12."
    ]
  },
  "ht-2025-mc2-q44": {
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
      "file": "UP 2 MC MS3103 Sem 1 20252026.pdf",
      "pages": [
        13
      ],
      "original": "44\nThe concept of similarity in convection means that:\n\nThe velocities are equal in magnitude\n\nThe governing equations and boundary conditions are the same in dimensionless form\n\nTwo flows have identical dimensions\n\nThe temperatures are the same everywhere",
      "originalLanguage": "en",
      "originalStatus": "verified"
    },
    "sourceNotes": [
      "Naskah ujian: [UP 2 MC MS3103 Sem 1 20252026.pdf](https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view), halaman 13."
    ]
  }
};

export function addHistoricalExamEvidence(items: ProblemItem[]): ProblemItem[] {
  return items.map(item => ({ ...item, ...evidence[item.id] }));
}
