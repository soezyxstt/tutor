import type { ProblemItem } from '@tutor/core';

type Verified = Pick<NonNullable<ProblemItem['sourceDetails']>, 'original' | 'originalFormat' | 'additionalPapers'> & {
  figures?: ProblemItem['examFigures'];
};

// Wording and assigned points from the cited paper. The section drawings above
// the worked analysis remain separate from the figures supplied on the paper.
const verified: Record<string, Verified> = {
  "termo-2023-up1-q1": {
    "original": "1. (25%) An U-tube manometer (shown in sketch (a)) filled with oil (density = 800 kg/m³) shows a height difference (h) of 30 cm.\n\na. What is the gauge pressure?\n\nb. If the right branch is tilted to make an angle of 30° with the horizontal, as shown in sketch (b), what should the length of the column in the tilted tube be relative to the U-tube (L)?\n\nc. What is the advantage of the tilted tube manometer compared to the U tube?",
    "figures": [
      {
        "src": "/exam-figures/2023-up1-q1.svg",
        "alt": "(a) Vertical U-tube filled with oil; h is the vertical difference between the surfaces. (b) Inclined U-tube with the right branch at 30° and length L measured along the inclined tube.",
        "page": 1
      }
    ]
  },
  "termo-2023-up1-q2": {
    "original": "2. (35%) A piston-cylinder, initially at a volume of 3.53 ft³, undergoes a constant-pressure expansion at 2 bar to a final volume of 4.23 ft³ while slowly heated through the base. The change in internal energy of the gas is 0.25 kJ. The piston and cylinder walls are fabricated from heat-resistant material, and the piston moves smoothly in the cylinder. The local atmospheric pressure is 1 bar.\n\na. For the gas as the system, evaluate work and heat transfer, each in kJ.\n\nb. For the piston as the system, evaluate work and change in potential energy, each in kJ.",
    "figures": [
      {
        "src": "/exam-figures/2023-up1-q2.svg",
        "alt": "Piston above gas in a cylinder, atmospheric pressure 1 bar above the piston, and heat Q into the gas through the base.",
        "page": 1
      }
    ]
  },
  "termo-2023-up1-q3": {
    "original": "3. (20%) In new temperature scale (°S), the freezing point of water is 40°S, while boiling point of water is 123°S.\n\nIf a measurement shows 89°S, what is the temperature in °C, °F, K, and °R?"
  },
  "termo-2023-up1-q4": {
    "original": "4. (20%) A refrigerator (shown in the right figure) freezes meat. During the process it receives an averaged power input of 0.15 kW while rejecting energy by heat transfer to the surroundings at an average rate of 0.6 kW. If the amount of heat removed from the meat is 5000 kJ, then:\n\na. draw schematically a refrigeration cycle system with its energy flows,\n\nb. how long it takes to cool the meat, (in hours),\n\nc. calculate the refrigerator’s coefficient of performance.",
    "figures": [
      {
        "src": "/exam-figures/2023-up1-q4.svg",
        "alt": "Refrigerator with a rear coil rejecting heat at 0.6 kW and a plug supplying power at 0.15 kW.",
        "page": 1
      }
    ]
  },
  "termo-2024-up1-q1": {
    "original": "1. (10%) In classical thermodynamics, the energy of a substance consists of internal energy (U), kinetic energy (KE), and potential energy (PE). How does the concept of internal energy (U) differ from kinetic (KE) and potential energy (PE)?"
  },
  "termo-2024-up1-q2": {
    "original": "2. (15%) A piston compresses gas in a cylinder.\n\na) Draw the schematic of the system.\n\nb) Determine whether the system is a closed system or control volume.\n\nc) If the work done on the system is 50 kJ, and the gas loses 10 kJ of heat to the surroundings, what is the change in the internal energy of the gas? (increases/decreases)."
  },
  "termo-2024-up1-q3": {
    "original": "3. (15%) Figure shows a closed, rigid cylinder containing a mixture of liquid-vapor of water at 150 °C. Determine the quality of the mixture, expressed as a percent.",
    "figures": [
      {
        "src": "/exam-figures/2024-up1-q3.svg",
        "alt": "Rigid cylinder at T = 150°C. A scale reads from 0 to 70. Saturated liquid reaches the 20 mark, and saturated vapor extends to the 50 mark. The scale has no labeled unit.",
        "page": 1
      }
    ]
  },
  "termo-2024-up1-q4": {
    "original": "4. (30%) A system consists of 2 kg of carbon dioxide gas initially at state 1, where $p_1$ = 1 bar, $T_1$ = 300 K. The system undergoes a power cycle comprised of the following processes:\n\n• Process 1–2: Constant volume to $p_2$ = 4 bar\n\n• Process 2–3: Expansion with $pv^{1.28}$ = constant\n\n• Process 3–1: Constant-pressure compression.\n\nAssuming the ideal gas model and neglecting kinetic and potential energy effects,\n\na) Sketch the cycle on a p–v diagram\n\nb) Calculate the cycle's thermal efficiency.",
    "originalFormat": "markdown"
  },
  "termo-2024-up1-q5": {
    "original": "5. (30%) A residential air-conditioning system operates steadily, as shown in Figure. Refrigerant 22 circulates through the components of the system. Property data at key locations are given in the figure. Assume that the condenser outlet is at saturated liquid. If the evaporator removes energy by heat transfer from the room air at a rate of 600 Btu/min, determine\n\na) The rate of heat transfer between the compressor and the surroundings, in Btu/min\n\nb) The coefficient of performance.",
    "figures": [
      {
        "src": "/exam-figures/2024-up1-q5.svg",
        "alt": "Residential air-conditioning circuit. State 1: 120 lbf/in² and saturated vapor. State 2: 225 lbf/in² and 130 Btu/lb. State 3: 225 lbf/in². State 4: 62°F. Compressor input is 200 Btu/min. Outdoor air enters at 90°F and exits above 90°F; return room air enters at 75°F and supply air exits below 75°F.",
        "page": 2
      }
    ]
  },
  "termo-2024-up2-q1": {
    "original": "1. (15%) Identify and describe two types of irreversibilities in thermodynamic systems."
  },
  "termo-2024-up2-q2": {
    "original": "2. (15%) A refrigerator operates between $T_H$ = 300 K and $T_C$ = 270 K. If the refrigerator extracts $Q_C$ = 200 kJ of heat from the cold reservoir, calculate:\n\na) The coefficient of performance (COP) of the refrigerator.\n\nb) The work input required in kJ.\n\nc) The heat rejected to the hot reservoir in kJ.",
    "originalFormat": "markdown"
  },
  "termo-2024-up2-q3": {
    "original": "3. (35%) Steam turbine operating at steady state and develop the power of 3950 kW. Steam enters the turbine at 8 MPa, 600°C, and expands to 10 kPa. The mass flow rate is 3 kg/s. Heat transfer to the surroundings, kinetic and potential energy effects are negligible.\n\na) Sketch the process in T-s diagram.\n\nb) Determine the isentropic efficiency and the rate of entropy production within the turbine in kW/K.\n\nc) From the results of your answers above, provide your opinion regarding the second law of thermodynamics."
  },
  "termo-2024-up2-q4": {
    "original": "4. (35%) An air heater uses an electric heater with a power of 0.1 kW. Air enters the insulated pipe at a temperature of 60°F and a pressure of 1 atm. The air exits at a temperature of 140°F and a pressure of slightly less than 1 atm. Kinetic and potential energy effects can be ignored. Let T₀ = 60°F, p₀ = 1 atm. For steady-state operation:\n\na) Determine the exergy destruction rate [kW]\n\nb) Calculate the exergetic efficiency of the heater",
    "figures": [
      {
        "src": "/exam-figures/2024-up2-q4.svg",
        "alt": "An insulated horizontal pipe with airflow from state 1 to state 2 and a resistance heater connected to positive and negative terminals.",
        "page": 1
      }
    ]
  },
  "termo-2025-up2-q1": {
    "original": "1. Water enters a steady-flow turbine at 3.0 MPa and 400°C. It expands to an exit pressure of 1 bar. Neglect kinetic and potential energy changes and stray heat transfer. Consider two possible descriptions of the turbine exit:\n\na. the water leaves with quality of 90%\n\nb. the water leaves as saturated vapor\n\nFor each case, state whether that exit condition is physically possible or impossible based on the entropy rate balance (explain briefly why).\n\nIf yes, calculate the specific work produced by the turbine (kJ/kg) and the turbine isentropic efficiency."
  },
  "termo-2025-up2-q2": {
    "original": "2. Air enters an adiabatic compressor operating at steady state at T₁ = 320 K, p₁ = 1.5 bar, with a velocity of 70 m/s. At the exit, T₂ = 550 K, p₂ = 6 bar, and the velocity is 150 m/s. The air can be modeled as an ideal gas with non-constant specific heat.\n\nLet T₀ = 300 K, p₀ = 1 bar. Ignore the change of potential energy. Determine:\n\na. T-s diagram of the process\n\nb. the actual power required by the compressor [kJ/kg]\n\nc. the rate of exergy destruction within the compressor [kJ/kg]\n\nd. exergetic efficiency of the process."
  },
  "termo-2025-up2-q3": {
    "original": "3. In winter, a steady state heat pump is expected to provide 30000 Btu/h to maintain a dwelling at 68°F on a day when the outside temperature is 35°F. The input power required by the heat pump is 5 hp.\n\na. What is the minimum theoretical power required (in hp) for this operation? Is the power of 5 hp enough to realize its operation? Please include your analysis.\n\nb. If an electric heater is used for heating, how much electrical power is required? Compare this to the power required by a heat pump. Explain conceptually whether the power requirements are the same or different.\n\nc. In summer, the heat pump functions as an air conditioner inside the house at the opposite temperature. Calculate its actual and the maximum theoretical COP. Compare this with the COP when it is used for space heating in winter and explain."
  },
  "termo-2024-up4-q1": {
    "original": "1. (10%) Theoretical understanding assessment\n\na. What is Dalton's Model, and how is it applied to analyze gas mixtures?\n\nb. In an air conditioning system, condensation occurs in the condensate drain line. Explain the thermodynamic processes in the cooling cycle that lead to condensate formation.\n\nc. What is the adiabatic flame temperature, and how is it calculated for an ideal combustion process? Why is it important for analyzing the combustion process?"
  },
  "termo-2024-up4-q2": {
    "original": "2. (25%) A gas mixture consisting of CO2 and O2 with mole fractions of 0.8 and 0.2, respectively, undergoes isentropic expansion at steady state through a nozzle. The process starts at 700 K and 5 atm, and the exit pressure is 1 atm. Calculate the temperature at the nozzle exit [K]. Perform a maximum of three iterations to determine the correct temperature."
  },
  "termo-2024-up4-q4": {
    "original": "4. (35%) A steady-state combustion process occurs in a combustion chamber where octane gas (C₈H₁₈) at 25°C and 1 atm is burned with stoichiometric air under the same conditions. The combustion products, consisting of CO₂, H₂O, and N₂, exit at 1200 K. Given that the heat transfer from the combustion chamber to the surroundings is 2500 kW, calculate the mass flow rate of the fuel [kg/s]."
  },
  "termo-2024-up3-q1": {
    "original": "1. (10%) Otto-Diesel Cycle Comparison\n\na) What is the main difference between the Otto cycle and the Diesel cycle in terms of heat addition?\n\nb) Compare the efficiencies of the Diesel cycle and Otto cycle for the same compression ratio, using p-v diagram. Which one is higher, and why?"
  },
  "termo-2024-up3-q2": {
    "original": "2. (30%) A reheated Rankine cycle steam power generation system, using water as the working fluid. Superheated vapor enters the first-stage turbine at 10 MPa, 480°C, and the condenser pressure is 6 kPa. Steam expands through the first-stage turbine to 0.7 MPa and then is reheated to 470°C. Both stages of the turbine and pump operate isentropically. For the cycle:\n\na) Draw the process flow diagram of the system and the process on the T-s diagram.\n\nb) The rate of heat addition per kg of steam flowing [kJ/kg]\n\nc) The thermal efficiency [%]\n\nd) Explain one main advantage and two other advantages of reheated steam power generation system compared to the non-reheated system?"
  },
  "termo-2024-up3-q3": {
    "original": "3. (35%) A turbojet aircraft is flying at an altitude of 5 km where the ambient pressure is approximately 50 kPa and the ambient temperature is -20°C. The velocity of the aircraft is 280 m/s. The pressure ratio across the compressor is 14, and the cycle maximum temperature is 1450 K. Turbine, nozzle, and diffuser operate isentropically, while the isentropic efficiency of the compressor is 85%. For the turbojet engine:\n\na) Draw the schematic of the process in the turbojet engine, including the diffuser and nozzle\n\nb) Draw the T-s diagram for the processes in the turbojet engine\n\nc) Calculate the maximum pressure in the turbojet system [kPa]\n\nd) Determine the rate of heat addition per kg of air flowing [kJ/kg]\n\ne) Estimate the velocity of air exit from the nozzle [m/s]"
  },
  "termo-2024-up3-q4": {
    "additionalPapers": [
      {
        "url": "https://drive.google.com/file/d/1FBveZVfpmNIucrCidKFmMQL-esZb-yNc/view",
        "file": "UP3 (2)_Termo_2024.jpg",
        "pages": [
          1
        ]
      }
    ],
    "original": "4. (25%) A vapor-compression refrigerator is using R-134a as its working fluid. The refrigerant enters the compressor as saturated vapor at a temperature of −8°C and exits the compressor at 10 bar, 50°C. The refrigerant exits the condenser as saturated liquid. The refrigerant mass flow rate is 0.2 kg/s. Calculate:\n\na) The compressor power [kW]\n\nb) The isentropic efficiency of the compressor [%]\n\nc) The refrigeration capacity [ton] (1 ton of refrigeration is equal to 211 kJ/min)\n\nd) The Coefficient of Performance (COP).\n\ne) What will happen when the refrigerant is leaking so that its mass flow rate is reduced? Focus your explanation based on the effect to the compressor and the refrigerant states in the system."
  }
};

const verifiedFileNames: Record<string, string> = {
  "https://drive.google.com/file/d/13knkhJscEi9HRqeSEnWmljDjuzpnc2yT/view": "UP1_Soal.pdf",
  "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view": "UP 1 Termodinamika Teknik.pdf",
  "https://drive.google.com/file/d/1HbXykHoZKURS-OfZhEm6LehsyXgXyXx-/view": "UP2_Termo_2024.jpg",
  "https://drive.google.com/file/d/1Yv74hY84EtFiQATVjJqU1BhfsF9M1n9G/view": "UP3_Soal.pdf",
  "https://drive.google.com/file/d/1mWhvoGXYNs631gH9nMCJQEWNyoDvustX/view": "UP4_Soal.pdf",
  "https://drive.google.com/file/d/1RNeR0Bp6G9SeSwWo2IptWk80u21pNrs4/view": "UP 1 MS2103 Sem 1 20252026.pdf",
  "https://drive.google.com/file/d/1HYJDUc8aG11Sc_KQIx-zderxI4sNb6ci/view": "UP 2 MS2103 Sem 1 20252026.pdf"
};

export function withExamSource(problem: ProblemItem): ProblemItem {
  const source = problem.sourceDetails;
  if (!source) return problem;
  const file = verifiedFileNames[source.url] ?? source.file;
  const copy = verified[problem.id];
  if (!copy) return { ...problem, sourceDetails: { ...source, file } };
  const { figures, ...transcription } = copy;
  return {
    ...problem,
    examFigures: figures,
    sourceDetails: { ...source, ...transcription, file, originalLanguage: 'en', originalStatus: 'verified' },
  };
}
