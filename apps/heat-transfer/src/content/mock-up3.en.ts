import type { LessonTranslation, MockExamTranslation } from '@tutor/core';

export const up3FormulaSheetEn = "## Free convection\n\nUse film temperature $T_f=(T_s+T_\\infty)/2$ for fluid properties. An ideal gas uses absolute kelvin temperature in $\\beta=1/T_f$.\n\n$$Gr_L=\\frac{g\\beta|T_s-T_\\infty|L^3}{\\nu^2},\\quad Pr=\\frac\\nu\\alpha,\\quad Ra_L=Gr_LPr.$$\n$$\\overline h=\\frac{k\\overline{Nu}_L}{L},\\qquad q=\\overline hA(T_s-T_\\infty).$$\n\nVertical plate, laminar relation for $Ra_L\\lesssim10^9$:\n\n$$\\overline{Nu}_L=0.68+\\frac{0.670Ra_L^{1/4}}{[1+(0.492/Pr)^{9/16}]^{4/9}}.$$\n\nVertical plate, all-range relation:\n\n$$\\overline{Nu}_L=\\left[0.825+\\frac{0.387Ra_L^{1/6}}{[1+(0.492/Pr)^{9/16}]^{8/27}}\\right]^2.$$\n\nFor a horizontal plate use $L_c=A_s/P$. Hot upper face: $\\overline{Nu}=0.54Ra^{1/4}$ for $10^4\\le Ra\\le10^7$, then $0.15Ra^{1/3}$ for $10^7\\le Ra\\le10^{11}$. Hot lower face: $\\overline{Nu}=0.52Ra^{1/5}$ for $10^4\\le Ra\\le10^9$, following the source edition.\n\nHorizontal cylinder, based on diameter and valid up to about $Ra_D=10^{12}$:\n\n$$\\overline{Nu}_D=\\left[0.60+\\frac{0.387Ra_D^{1/6}}{[1+(0.559/Pr)^{9/16}]^{8/27}}\\right]^2.$$\n\nHere $g$ is gravity, $\\beta$ volumetric expansion, $\\nu$ kinematic viscosity, $\\alpha$ thermal diffusivity, $k$ conductivity, and $A$ active area.\n\n## Boiling and critical heat flux\n\nSurface superheat is $\\Delta T_e=T_s-T_{sat}$. For established saturated nucleate pool boiling, Rohsenow gives:\n\n$$q_s''=\\mu_lh_{fg}\\left[\\frac{g(\\rho_l-\\rho_v)}{\\sigma}\\right]^{1/2}\\left[\\frac{c_{p,l}\\Delta T_e}{C_{s,f}h_{fg}Pr_l^n}\\right]^3.$$\n\nUse the surface-fluid coefficient and exponent stated in the question. They depend on fluid, material, and surface condition. This relation does not predict boiling onset or film boiling.\n\nFor the specified large horizontal surface:\n\n$$q_{CHF}''=0.149h_{fg}\\rho_v\\left[\\frac{\\sigma g(\\rho_l-\\rho_v)}{\\rho_v^2}\\right]^{1/4}.$$\n$$Q=q_s''A,\\qquad h_b=\\frac{q_s''}{\\Delta T_e},\\qquad \\dot m=\\frac{Q}{h_{fg}}.$$\n\nEvaluate properties at saturation. Use liquid dynamic viscosity $\\mu_l$, latent heat $h_{fg}$, liquid and vapour densities $\\rho_l,\\rho_v$, surface tension $\\sigma$, liquid specific heat $c_{p,l}$, and liquid Prandtl number $Pr_l$.\n\n## Film condensation\n\nAssume pure saturated vapour, fixed wall temperature, and negligible vapour shear. Liquid properties use film temperature; vapour properties and latent heat use saturation temperature.\n\n$$h_{fg}'=h_{fg}+0.68c_{p,l}(T_{sat}-T_s).$$\n\nVertical plate with a waveless laminar film:\n\n$$\\overline h_L=0.943\\left[\\frac{g\\rho_l(\\rho_l-\\rho_v)k_l^3h_{fg}'}{\\mu_l(T_{sat}-T_s)L}\\right]^{1/4}.$$\n$$q=\\overline h_LWL(T_{sat}-T_s),\\quad \\dot m=\\frac{q}{h_{fg}'},\\quad Re_\\delta=\\frac{4\\dot m}{W\\mu_l}.$$\n$$h_L=\\frac34\\overline h_L,\\qquad\\delta_L=\\frac{k_l}{h_L}.$$\n\nThe stated waveless model needs $Re_\\delta\\lesssim30$. About 30 to 1800 requires a wave-aware film model; higher values require a turbulent model.\n\nOne horizontal tube:\n\n$$\\overline h_1=0.729\\left[\\frac{g\\rho_l(\\rho_l-\\rho_v)k_l^3h_{fg}'}{\\mu_l(T_{sat}-T_s)D}\\right]^{1/4}.$$\n\nUse the column exponent stated in each question: the empirical form is $\\overline h_N=\\overline h_1N^{-1/6}$; the continuous-film comparison uses $N^{-1/4}$. Do not mix the two. Total curved area is $N\\pi D\\ell$. The plate uses width $W$ and height $L$; tubes use diameter $D$ and length $\\ell$.\n\n## Heat exchangers: LMTD and effectiveness-NTU\n\nFor steady, loss-free, single-phase streams with fixed specific heats:\n\n$$q=C_h(T_{h,i}-T_{h,o})=C_c(T_{c,o}-T_{c,i}),\\qquad C=\\dot m c_p.$$\n$$\\Delta T_{lm}=\\frac{\\Delta T_1-\\Delta T_2}{\\ln(\\Delta T_1/\\Delta T_2)},\\qquad q=UAF\\Delta T_{lm}.$$\n\nBoth terminal differences must be positive. If they are equal, LMTD equals that common value. Counterflow pairs $T_{h,i}-T_{c,o}$ and $T_{h,o}-T_{c,i}$. Parallel flow pairs $T_{h,i}-T_{c,i}$ and $T_{h,o}-T_{c,o}$. Ideal single-pass arrangements use $F=1$; other arrangements may need a correction factor.\n\nFor equal reference areas and a plane wall, add area-specific fouling resistances:\n\n$$\\frac1U=\\frac1{h_h}+R_{f,h}^{\\prime\\prime}+\\frac{\\delta_w}{k_w}+R_{f,c}^{\\prime\\prime}+\\frac1{h_c}.$$\n$$C_r=\\frac{C_{min}}{C_{max}},\\quad NTU=\\frac{UA}{C_{min}},\\quad q_{max}=C_{min}(T_{h,i}-T_{c,i}),\\quad q=\\varepsilon q_{max}.$$\n\nParallel flow:\n\n$$\\varepsilon=\\frac{1-e^{-NTU(1+C_r)}}{1+C_r}.$$\n\nCounterflow for $C_r\\ne1$:\n\n$$\\varepsilon=\\frac{1-e^{-NTU(1-C_r)}}{1-C_re^{-NTU(1-C_r)}}.$$\n\nAt $C_r=1$, counterflow uses $\\varepsilon=NTU/(1+NTU)$. For phase change at fixed temperature, $C_r\\to0$ and $\\varepsilon=1-e^{-NTU}$. Match $U$ to its reference area; $U_iA_i=U_oA_o$.";

export const up3SolutionTranslations: Record<string, LessonTranslation> = {
  "up3-es01": {
    "title": "Vertical plate and the laminar limit",
    "source": "UP3 mock · Essay 1",
    "sourceNotes": [
      "Original practice question from the Perpan UP3 mock, not an official paper or an official exam prediction.",
      "Values and package pairings follow the original source; the solution adds the engineering analysis structure and model checks."
    ],
    "known": "A vertical heated face releases heat to still air. Only that face is active. We compare its original height with a plate twice as tall.",
    "assumptions": [
      "Treat the plate temperature as uniform and the heat-transfer rate as steady.",
      "Use the given fixed air properties at the film temperature, with ideal-gas thermal expansion.",
      "Ignore radiation and heat through the insulated rear face and edges.",
      "Use vertical height for the boundary-layer length, and check the Rayleigh range for each height."
    ],
    "tags": [
      "Free convection",
      "UP3 mock"
    ],
    "statement": "One face of a vertical plate, $0.40\\,\\mathrm m$ high and $0.30\\,\\mathrm m$ wide, stays at a uniform $60\\,^{\\circ}\\mathrm C$. Still surrounding air is at $20\\,^{\\circ}\\mathrm C$. Insulation covers the rear face and every edge. Ignore radiation and use the supplied fixed air properties. Use the laminar Churchill and Chu relation for the initial plate. When the height becomes $0.80\\,\\mathrm m$, check the regime again and use the all-range relation if needed. All values are synthetic practice data.",
    "given": [
      "$L$ = 0.40 m. Initial plate height.",
      "$W$ = 0.30 m. Plate width.",
      "$T_s$ = 60 °C. Exposed-face temperature.",
      "$T_\\infty$ = 20 °C. Far-field air temperature.",
      "$k$ = 0.0273 W/(m K). Air conductivity at film temperature.",
      "$\\nu$ = 1.70 × 10⁻⁵ m²/s. Kinematic viscosity.",
      "$\\alpha$ = 2.40 × 10⁻⁵ m²/s. Thermal diffusivity.",
      "$\\beta$ = 1/313.15 K⁻¹. Ideal-gas volumetric expansion coefficient.",
      "$g$ = 9.81 m/s². Gravitational acceleration."
    ],
    "asked": "**a.** Find film temperature, $Pr$, and $Ra_L$. Decide whether the laminar relation applies.\n\n**b.** Find $\\overline{Nu}_L$, $\\overline h$, and heat transfer from the initial plate.\n\n**c.** Increase height to $0.80\\,\\mathrm m$ at fixed width and temperatures. Recalculate Rayleigh and heat transfer with a suitable relation.\n\n**d.** Find the height at which $Ra_L=10^9$. Explain why retaining the original coefficient for every height can mislead.",
    "simulation": {
      "title": "System schematic",
      "caption": "The schematic follows the stated conditions. Labels and heat-flow directions support the analysis; dimensions are not drawn to scale.",
      "params": []
    },
    "steps": [
      {
        "id": "up3-es01-s1",
        "title": "Choose the reference length and temperature",
        "content": "The boundary layer grows upward, so vertical height is the characteristic length. Only one face transfers heat. Use the mean of surface and ambient temperatures for the film temperature, then convert it to kelvin for the ideal-gas expansion coefficient. The supplied properties already use this film state.\n\n$$\nT_f=\\frac{60+20}{2}=40\\,^{\\circ}\\mathrm C=313{,}15\\,\\mathrm K,\\qquad A=LW=0{,}12\\,\\mathrm{m^2}\n$$",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES01",
            "note": "Original practice data and model; solution step: Choose the reference length and temperature"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 9.5 and 9.6.1, Eq. 9.23, 9.25, 9.26 and 9.27; 603 to 607 (printed pages)."
          }
        ]
      },
      {
        "id": "up3-es01-s2",
        "title": "Check the flow regime before choosing a relation",
        "content": "Prandtl compares momentum and thermal diffusion. Rayleigh combines buoyancy with those diffusion processes. Insert a 40 K temperature difference and the original 0.40 m height. The result is below the approximate billion-scale vertical-plate transition, so the given laminar relation applies.\n\n$$\nPr=\\frac{1{,}70\\times10^{-5}}{2{,}40\\times10^{-5}}=0{,}7083,\\qquad Ra_L=\\frac{(9{,}81)(1/313{,}15)(40)(0{,}40)^3}{(1{,}70\\times10^{-5})(2{,}40\\times10^{-5})}=1{,}9656\\times10^8\n$$",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES01",
            "note": "Original practice data and model; solution step: Check the flow regime before choosing a relation"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 9.5 and 9.6.1, Eq. 9.23, 9.25, 9.26 and 9.27; 603 to 607 (printed pages)."
          }
        ],
        "hint": "First check whether geometry and flow conditions fit the relation you plan to use.",
        "rationale": {
          "whyThisMethod": "The supplied data and physical conditions determine this relation. Once the model fits, we can substitute values with a consistent length scale and units.",
          "commonPitfall": "Choosing a familiar correlation without checking geometry, property temperature, or the flow range."
        }
      },
      {
        "id": "up3-es01-s3",
        "title": "Find the original average coefficient and heat rate",
        "content": "The Nusselt relation gives the average over the full height. Convert it to a coefficient with the same height, then use Newton cooling. Heat flows from the hotter plate to the air. Watch the area: insulation leaves one active face, so multiplying by two would overcount heat transfer.\n\n$$\n\\begin{aligned}\\overline{Nu}_L&=0{,}68+\\frac{0{,}670Ra_L^{1/4}}{[1+(0{,}492/Pr)^{9/16}]^{4/9}}=61{,}554,\\\\\\overline h&=\\frac{(61{,}554)(0{,}0273)}{0{,}40}=4{,}201\\,\\mathrm{W/(m^2K)},\\\\q&=(4{,}201)(0{,}12)(40)=20{,}165\\,\\mathrm W.\\end{aligned}\n$$",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES01",
            "note": "Original practice data and model; solution step: Find the original average coefficient and heat rate"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 9.5 and 9.6.1, Eq. 9.23, 9.25, 9.26 and 9.27; 603 to 607 (printed pages)."
          }
        ]
      },
      {
        "id": "up3-es01-s4",
        "title": "Recheck the taller plate",
        "content": "Doubling height multiplies Rayleigh by eight and doubles active area. The new Rayleigh number exceeds the laminar limit, so use the all-range relation. Heat transfer changes through both area and coefficient. The two empirical correlations need not meet exactly at the transition threshold.\n\n$$\n\\begin{aligned}Ra_{0{,}8}&=8Ra_{0{,}4}=1{,}5725\\times10^9,\\\\\\overline{Nu}_{0{,}8}&=\\left[0{,}825+\\frac{0{,}387Ra_{0{,}8}^{1/6}}{[1+(0{,}492/Pr)^{9/16}]^{8/27}}\\right]^2=141{,}278,\\\\\\overline h_{0{,}8}&=4{,}821\\,\\mathrm{W/(m^2K)},\\\\q_{0{,}8}&=(4{,}821)(0{,}80\\times0{,}30)(40)=46{,}283\\,\\mathrm W.\\end{aligned}\n$$",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES01",
            "note": "Original practice data and model; solution step: Recheck the taller plate"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 9.5 and 9.6.1, Eq. 9.23, 9.25, 9.26 and 9.27; 603 to 607 (printed pages)."
          }
        ]
      },
      {
        "id": "up3-es01-s5",
        "title": "Find the limiting height and interpret it",
        "content": "Rearrange Rayleigh for height using a cube root. The result is a model threshold, not an exact transition location in every experiment. Keeping the original coefficient would predict only 40.33 W for the taller plate. That estimate misses the boundary-layer change. The calculated rates include convection alone.\n\n$$\nL_{Ra=10^9}=\\left[\\frac{(10^9)\\nu\\alpha}{g\\beta\\Delta T}\\right]^{1/3}=0{,}688\\,\\mathrm m\n$$\n\n**Check the result:**\n\n- Use one-face area, not $2LW$.\n- The original $Ra_L<10^9$, but doubling height crosses the chosen laminar limit.\n- Fixed properties and omitted radiation limit the model.",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES01",
            "note": "Original practice data and model; solution step: Find the limiting height and interpret it"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 9.5 and 9.6.1, Eq. 9.23, 9.25, 9.26 and 9.27; 603 to 607 (printed pages)."
          }
        ]
      }
    ],
    "finalAnswer": "$$\n\\boxed{\\begin{aligned}q_{0{,}40}&=20{,}16\\,\\mathrm W,\\\\q_{0{,}80}&=46{,}28\\,\\mathrm W,\\\\L_{Ra=10^9}&=0{,}688\\,\\mathrm m.\\end{aligned}}\n$$",
    "takeaway": "Check model choice, units, heat-flow direction, and result limits before drawing a conclusion."
  },
  "up3-es02": {
    "title": "Two faces of a horizontal plate",
    "source": "UP3 mock · Essay 2",
    "sourceNotes": [
      "Original practice question from the Perpan UP3 mock, not an official paper or an official exam prediction.",
      "Values and package pairings follow the original source; the solution adds the engineering analysis structure and model checks."
    ],
    "known": "Both faces of a horizontal heated plate release heat to still air. Their areas and temperatures match, but gravity affects their flows differently.",
    "assumptions": [
      "Keep both faces at one uniform steady temperature.",
      "Treat the upper and lower flows separately; ignore edge heat loss and radiation.",
      "Use the supplied constant properties at the 50 °C film temperature.",
      "Use the area and perimeter of one face in the characteristic length."
    ],
    "tags": [
      "Free convection",
      "UP3 mock"
    ],
    "statement": "A thin horizontal plate measures $0.40\\times0.40\\,\\mathrm m$ and stays at $70\\,^{\\circ}\\mathrm C$. Both faces meet still air at $30\\,^{\\circ}\\mathrm C$. Ignore edges, radiation, and interaction between the two flows. Use $L_c=A_s/P$ for each face. The hot upper face uses $\\overline{Nu}=0.54Ra^{1/4}$; the lower face uses $\\overline{Nu}=0.52Ra^{1/5}$. All values are synthetic practice data.",
    "given": [
      "$a$ = 0.40 m. Square side length.",
      "$T_s$ = 70 °C. Plate temperature.",
      "$T_\\infty$ = 30 °C. Air temperature.",
      "$k$ = 0.0280 W/(m K). Conductivity at the 50 °C film state.",
      "$\\nu$ = 1.81 × 10⁻⁵ m²/s. Kinematic viscosity.",
      "$\\alpha$ = 2.56 × 10⁻⁵ m²/s. Thermal diffusivity.",
      "$\\beta$ = 1/323.15 K⁻¹. Volumetric expansion coefficient.",
      "$g$ = 9.81 m/s². Gravitational acceleration."
    ],
    "asked": "**a.** Find one-face area, perimeter, $L_c$, $Pr$, and $Ra_{L_c}$.\n\n**b.** Find each face coefficient and heat-transfer rate.\n\n**c.** Find the minimum heater power required by this model. What fraction leaves through the upper face?\n\n**d.** Explain the difference between the faces and check both correlation ranges.",
    "simulation": {
      "title": "System schematic",
      "caption": "The schematic follows the stated conditions. Labels and heat-flow directions support the analysis; dimensions are not drawn to scale.",
      "params": []
    },
    "steps": [
      {
        "id": "up3-es02-s1",
        "title": "Separate area from characteristic length",
        "content": "Calculate each face separately. For this horizontal-plate correlation, divide one-face area by perimeter. The characteristic length is neither plate side length nor thickness. Film temperature is 50 °C, or 323.15 K, and both faces have a 40 K driving difference.\n\n$$\nA_s=(0{,}40)^2=0{,}16\\,\\mathrm{m^2},\\qquad P=4(0{,}40)=1{,}60\\,\\mathrm m,\\qquad L_c=\\frac{A_s}{P}=0{,}10\\,\\mathrm m\n$$",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES02",
            "note": "Original practice data and model; solution step: Separate area from characteristic length"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 9.6.2, Eq. 9.29 to 9.32; 608 to 610 (printed pages)."
          }
        ]
      },
      {
        "id": "up3-es02-s2",
        "title": "Find the common Rayleigh number",
        "content": "Length, properties, and temperature-difference magnitude are the same for both faces. Their Rayleigh numbers therefore match. Their Nusselt numbers need not match, because orientation controls how readily warm air moves away from the wall. Check the correlation ranges before applying the two relations.\n\n$$\n\\begin{aligned}Pr&=\\frac{1{,}81\\times10^{-5}}{2{,}56\\times10^{-5}}=0{,}7070,\\\\Ra_{L_c}&=\\frac{(9{,}81)(1/323{,}15)(40)(0{,}10)^3}{(1{,}81\\times10^{-5})(2{,}56\\times10^{-5})}=2{,}6206\\times10^6.\\end{aligned}\n$$",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES02",
            "note": "Original practice data and model; solution step: Find the common Rayleigh number"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 9.6.2, Eq. 9.29 to 9.32; 608 to 610 (printed pages)."
          }
        ],
        "hint": "First check whether geometry and flow conditions fit the relation you plan to use.",
        "rationale": {
          "whyThisMethod": "The supplied data and physical conditions determine this relation. Once the model fits, we can substitute values with a consistent length scale and units.",
          "commonPitfall": "Choosing a familiar correlation without checking geometry, property temperature, or the flow range."
        }
      },
      {
        "id": "up3-es02-s3",
        "title": "Calculate the upper-face heat rate",
        "content": "Warm air above the plate can rise away and cooler air can replace it. The calculated Rayleigh number lies between ten thousand and ten million, within the stated upper-face relation, with Prandtl just above 0.7. Convert Nusselt to the average coefficient, then use one-face area.\n\n$$\n\\begin{aligned}\\overline{Nu}_{atas}&=0{,}54(2{,}6206\\times10^6)^{1/4}=21{,}727,\\\\\\overline h_{atas}&=\\frac{(21{,}727)(0{,}0280)}{0{,}10}=6{,}0835\\,\\mathrm{W/(m^2K)},\\\\q_{atas}&=(6{,}0835)(0{,}16)(40)=38{,}934\\,\\mathrm W.\\end{aligned}\n$$",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES02",
            "note": "Original practice data and model; solution step: Calculate the upper-face heat rate"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 9.6.2, Eq. 9.29 to 9.32; 608 to 610 (printed pages)."
          }
        ]
      },
      {
        "id": "up3-es02-s4",
        "title": "Calculate the lower-face heat rate",
        "content": "Below the plate, warm air tends to rise toward the wall. The resulting stable arrangement restricts replacement of near-wall air. The supplied lower-face relation uses coefficient 0.52 and exponent one fifth. Keep that relation and its range rather than substituting the upper-face formula.\n\n$$\n\\begin{aligned}\\overline{Nu}_{bawah}&=0{,}52(2{,}6206\\times10^6)^{1/5}=9{,}9927,\\\\\\overline h_{bawah}&=\\frac{(9{,}9927)(0{,}0280)}{0{,}10}=2{,}7980\\,\\mathrm{W/(m^2K)},\\\\q_{bawah}&=(2{,}7980)(0{,}16)(40)=17{,}907\\,\\mathrm W.\\end{aligned}\n$$",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES02",
            "note": "Original practice data and model; solution step: Calculate the lower-face heat rate"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 9.6.2, Eq. 9.29 to 9.32; 608 to 610 (printed pages)."
          }
        ]
      },
      {
        "id": "up3-es02-s5",
        "title": "Close the heater energy balance",
        "content": "At steady state, the plate stores no additional energy. Heater power equals the sum of the two convection rates under the stated model. The upper face carries about two thirds of the total. The lower-face Rayleigh limit also holds. Edge losses, radiation, supports, and wires may raise real heater demand beyond this estimate.\n\n$$\nP_{pemanas}=q_{atas}+q_{bawah}=56{,}841\\,\\mathrm W,\\qquad\\frac{q_{atas}}{P_{pemanas}}\\times100\\%=68{,}50\\%\n$$\n\n**Check the result:**\n\n- Use $L_c=0.10\\,\\mathrm m$, not the 0.40 m side length.\n- The lower face uses the stated $0.52Ra^{1/5}$ relation.\n- Add the two heat rates after calculating each face.",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES02",
            "note": "Original practice data and model; solution step: Close the heater energy balance"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 9.6.2, Eq. 9.29 to 9.32; 608 to 610 (printed pages)."
          }
        ]
      }
    ],
    "finalAnswer": "$$\n\\boxed{\\begin{aligned}q_{atas}&=38{,}93\\,\\mathrm W,\\\\q_{bawah}&=17{,}91\\,\\mathrm W,\\\\P_{pemanas}&=56{,}84\\,\\mathrm W.\\end{aligned}}\n$$",
    "takeaway": "Check model choice, units, heat-flow direction, and result limits before drawing a conclusion."
  },
  "up3-es03": {
    "title": "Nucleate boiling and critical heat flux",
    "source": "UP3 mock · Essay 3",
    "sourceNotes": [
      "Original practice question from the Perpan UP3 mock, not an official paper or an official exam prediction.",
      "Values and package pairings follow the original source; the solution adds the engineering analysis structure and model checks."
    ],
    "known": "A polished copper face boils saturated water. The supplied pressure and surface temperature define the surface superheat; nucleate boiling has already begun.",
    "assumptions": [
      "Use steady saturated nucleate boiling with the given polished-copper/water surface coefficient.",
      "Evaluate each fluid property at the supplied saturation state.",
      "Use the upper-face area only and treat its heat input as net heat into water.",
      "Use the stated large-horizontal-surface critical-flux model and compare the working flux with its limit."
    ],
    "tags": [
      "Boiling",
      "UP3 mock"
    ],
    "statement": "The upper face of a clean polished copper plate, $0.15\\times0.15\\,\\mathrm m$, heats saturated water at 1 atm. Surface temperature is $110\\,^{\\circ}\\mathrm C$, and nucleate boiling is established. Insulate the other surfaces. Use Rohsenow for heat flux and the large-horizontal-surface critical-flux relation with $C_{CHF}=0.149$. The supplied properties are rounded practice values. Ignore heat loss to anything other than the water.",
    "given": [
      "$A$ = 0.0225 m². Heater upper-face area.",
      "$T_s$ = 110 °C. Surface temperature.",
      "$T_{sat}$ = 100 °C. Saturated water near 1 atm.",
      "$\\rho_l$ = 957.9 kg/m³. Saturated liquid density.",
      "$\\rho_v$ = 0.5956 kg/m³. Saturated vapour density.",
      "$\\mu_l$ = 2.79 × 10⁻⁴ Pa s. Liquid dynamic viscosity.",
      "$c_{p,l}$ = 4217 J/(kg K). Liquid specific heat.",
      "$Pr_l$ = 1.76 . Liquid Prandtl number.",
      "$h_{fg}$ = 2.257 × 10⁶ J/kg. Latent heat of vaporization.",
      "$\\sigma$ = 0.0589 N/m. Surface tension.",
      "$C_{s,f}$ = 0.0128 . Water and polished copper pair, Table 10.1.",
      "$n$ = 1 . Prandtl exponent for that pair.",
      "$C_{CHF}$ = 0.149 . Large horizontal-surface coefficient.",
      "$g$ = 9.81 m/s². Gravitational acceleration."
    ],
    "asked": "**a.** Find $\\Delta T_e$, heat flux, boiling coefficient, and power entering the water.\n\n**b.** Find the evaporation rate.\n\n**c.** Find critical heat flux and the working-to-critical flux ratio.\n\n**d.** Explain why the nucleate-boiling relation cannot extend to arbitrarily high surface temperatures.",
    "simulation": {
      "title": "System schematic",
      "caption": "The schematic follows the stated conditions. Labels and heat-flow directions support the analysis; dimensions are not drawn to scale.",
      "params": []
    },
    "steps": [
      {
        "id": "up3-es03-s1",
        "title": "Choose saturation temperature and superheat",
        "content": "The water is saturated, so the operating pressure fixes the reference temperature. Surface superheat is 10 K. The problem already states that nucleate boiling is established. Use saturation properties in Rohsenow, not an average of surface and saturation temperatures, and keep the polished-copper surface coefficient.\n\n$$\n\\Delta T_e=T_s-T_{sat}=110-100=10\\,\\mathrm K\n$$",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES03",
            "note": "Original practice data and model; solution step: Choose saturation temperature and superheat"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.3 and 10.4.1 to 10.4.2, Eq. 10.5, 10.6 and Table 10.1; 656 to 663 (printed pages)."
          }
        ]
      },
      {
        "id": "up3-es03-s2",
        "title": "Apply Rohsenow with consistent units",
        "content": "The supplied viscosity is dynamic viscosity. Use latent heat in joules per kilogram because specific heat uses joules. Combining the fixed factors gives a coefficient of 143.445 multiplying the cube of superheat. The cubic dependence explains the strong heat-flux response to a small surface-temperature change.\n\n$$\nq_s^{\\prime\\prime}=\\mu_lh_{fg}\\left[\\frac{g(\\rho_l-\\rho_v)}{\\sigma}\\right]^{1/2}\\left[\\frac{c_{p,l}\\Delta T_e}{C_{s,f}h_{fg}Pr_l^n}\\right]^3\n$$\n\n$$\nq_s^{\\prime\\prime}=143{,}445(10)^3=1{,}43445\\times10^5\\,\\mathrm{W/m^2}\n$$",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES03",
            "note": "Original practice data and model; solution step: Apply Rohsenow with consistent units"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.3 and 10.4.1 to 10.4.2, Eq. 10.5, 10.6 and Table 10.1; 656 to 663 (printed pages)."
          }
        ],
        "hint": "First check whether geometry and flow conditions fit the relation you plan to use.",
        "rationale": {
          "whyThisMethod": "The supplied data and physical conditions determine this relation. Once the model fits, we can substitute values with a consistent length scale and units.",
          "commonPitfall": "Choosing a familiar correlation without checking geometry, property temperature, or the flow range."
        }
      },
      {
        "id": "up3-es03-s3",
        "title": "Convert heat flux to coefficient and power",
        "content": "Heat flux means power per area. Divide it by superheat to get the boiling coefficient, then multiply by active area to get total power. Only one face is active. A large coefficient is plausible because bubble motion renews liquid near the wall and evaporation carries latent heat.\n\n$$\n\\begin{aligned}h_b&=\\frac{q_s^{\\prime\\prime}}{\\Delta T_e}=1{,}43445\\times10^4\\,\\mathrm{W/(m^2K)},\\\\q&=q_s^{\\prime\\prime}A=(1{,}43445\\times10^5)(0{,}0225)=3227{,}52\\,\\mathrm W.\\end{aligned}\n$$",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES03",
            "note": "Original practice data and model; solution step: Convert heat flux to coefficient and power"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.3 and 10.4.1 to 10.4.2, Eq. 10.5, 10.6 and Table 10.1; 656 to 663 (printed pages)."
          }
        ]
      },
      {
        "id": "up3-es03-s4",
        "title": "Use the latent-energy balance",
        "content": "All net heat evaporates already saturated water, so no liquid sensible-heating term appears. Divide power by latent heat, then convert kilograms per second to grams per second. Subcooled inlet water or external heat losses would require a different energy balance.\n\n$$\n\\dot m=\\frac{q}{h_{fg}}=\\frac{3227{,}52}{2{,}257\\times10^6}=1{,}4300\\times10^{-3}\\,\\mathrm{kg/s}=1{,}4300\\,\\mathrm{g/s}\n$$",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES03",
            "note": "Original practice data and model; solution step: Use the latent-energy balance"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.3 and 10.4.1 to 10.4.2, Eq. 10.5, 10.6 and Table 10.1; 656 to 663 (printed pages)."
          }
        ]
      },
      {
        "id": "up3-es03-s5",
        "title": "Compare with the critical flux",
        "content": "Use saturation properties and the specified constant 0.149. The working flux is about 11.4% of the model critical flux, which is consistent with the chosen nucleate branch. The ratio is not a real-device safety certificate. Beyond the peak, reduced wetting and vapour coverage invalidate the Rohsenow branch.\n\n$$\nq_{CHF}^{\\prime\\prime}=C_{CHF}h_{fg}\\rho_v\\left[\\frac{\\sigma g(\\rho_l-\\rho_v)}{\\rho_v^2}\\right]^{1/4}\n$$\n\n$$\nq_{CHF}^{\\prime\\prime}=1{,}25865\\times10^6\\,\\mathrm{W/m^2},\\qquad\\frac{q_s^{\\prime\\prime}}{q_{CHF}^{\\prime\\prime}}=0{,}11397=11{,}40\\%\n$$\n\n**Check the result:**\n\n- Rohsenow needs the appropriate nucleate regime and surface-fluid pair.\n- Use $C_{CHF}=0.149$ for the stated large horizontal surface.\n- The critical-flux ratio is a model check, not proof of equipment safety.",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES03",
            "note": "Original practice data and model; solution step: Compare with the critical flux"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.3 and 10.4.1 to 10.4.2, Eq. 10.5, 10.6 and Table 10.1; 656 to 663 (printed pages)."
          }
        ]
      }
    ],
    "finalAnswer": "$$\n\\boxed{\\begin{aligned}q&=3{,}228\\,\\mathrm{kW},\\\\\\dot m&=1{,}430\\,\\mathrm{g/s},\\\\q_s^{\\prime\\prime}/q_{CHF}^{\\prime\\prime}&=11{,}40\\%.\\end{aligned}}\n$$",
    "takeaway": "Check model choice, units, heat-flow direction, and result limits before drawing a conclusion."
  },
  "up3-es04": {
    "title": "Find heater temperature from power",
    "source": "UP3 mock · Essay 4",
    "sourceNotes": [
      "Original practice question from the Perpan UP3 mock, not an official paper or an official exam prediction.",
      "Values and package pairings follow the original source; the solution adds the engineering analysis structure and model checks."
    ],
    "known": "A heater sends a specified net power into saturated water. We solve for its surface temperature and compare it with a question-defined flux limit.",
    "assumptions": [
      "Use the fixed surface condition and saturation properties in the Rohsenow relation.",
      "Treat the given power as net heat entering water through the single active face.",
      "Assume steady nucleate boiling and omit start-up behaviour.",
      "Apply the 40% criterion to heat flux, not temperature; it is a practice design condition."
    ],
    "tags": [
      "Boiling",
      "UP3 mock"
    ],
    "statement": "A clean polished copper plate has an active upper face of $0.10\\times0.10\\,\\mathrm m$. It supplies a net $800\\,\\mathrm W$ to saturated water at 1 atm in nucleate boiling. Use the supplied properties and correlations. For this design exercise, limit working flux to 40% of the estimated critical flux for a large horizontal surface. This 40% criterion belongs to the question; it is not a universal safety rule. Ignore property changes and all heat losses.",
    "given": [
      "$A$ = 0.0100 m². Active upper-face area.",
      "$q$ = 800 W. Initial net power.",
      "$f_{batas}$ = 0.40 . Question-defined critical-flux fraction.",
      "$T_{sat}$ = 100 °C. Saturated water near 1 atm.",
      "$\\rho_l$ = 957.9 kg/m³. Saturated liquid density.",
      "$\\rho_v$ = 0.5956 kg/m³. Saturated vapour density.",
      "$\\mu_l$ = 2.79 × 10⁻⁴ Pa s. Liquid dynamic viscosity.",
      "$c_{p,l}$ = 4217 J/(kg K). Liquid specific heat.",
      "$Pr_l$ = 1.76 . Liquid Prandtl number.",
      "$h_{fg}$ = 2.257 × 10⁶ J/kg. Latent heat of vaporization.",
      "$\\sigma$ = 0.0589 N/m. Surface tension.",
      "$C_{s,f}$ = 0.0128 . Water and polished copper pair, Table 10.1.",
      "$n$ = 1 . Prandtl exponent for that pair.",
      "$C_{CHF}$ = 0.149 . Large horizontal-surface coefficient.",
      "$g$ = 9.81 m/s². Gravitational acceleration."
    ],
    "asked": "**a.** Find initial heat flux, superheat, surface temperature, and boiling coefficient.\n\n**b.** At 1600 W, find the new surface temperature and explain why superheat does not double.\n\n**c.** Find the largest power under the 40% critical-flux criterion and the Rohsenow surface-temperature estimate at that power.\n\n**d.** Name two checks needed before using these results for a real heater.",
    "simulation": {
      "title": "System schematic",
      "caption": "The schematic follows the stated conditions. Labels and heat-flow directions support the analysis; dimensions are not drawn to scale.",
      "params": []
    },
    "steps": [
      {
        "id": "up3-es04-s1",
        "title": "Convert net power into heat flux",
        "content": "The active area is 0.01 square metres. Dividing net power by that area gives initial heat flux. Power lost to supports or other surroundings would not evaporate the water, but this problem omits those losses. Since surface temperature is unknown, we need the inverse form of Rohsenow.\n\n$$\nq_1^{\\prime\\prime}=\\frac{800}{0{,}0100}=8{,}0\\times10^4\\,\\mathrm{W/m^2}\n$$",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES04",
            "note": "Original practice data and model; solution step: Convert net power into heat flux"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.4.1 to 10.4.2, Eq. 10.5, 10.6 and Table 10.1; 660 to 663 (printed pages)."
          }
        ]
      },
      {
        "id": "up3-es04-s2",
        "title": "Invert the Rohsenow relation",
        "content": "Collect the fixed property and surface factors into K, measured in watts per square metre per kelvin cubed. Since heat flux equals K times superheat cubed, take the cube root of flux divided by K. Add saturation temperature to find surface temperature, then divide flux by superheat for the boiling coefficient.\n\n$$\n\\begin{aligned}K&=\\mu_lh_{fg}\\sqrt{\\frac{g(\\rho_l-\\rho_v)}{\\sigma}}\\left[\\frac{c_{p,l}}{C_{s,f}h_{fg}Pr_l^n}\\right]^3=143{,}445\\,\\mathrm{W/(m^2K^3)},\\\\\\Delta T_{e,1}&=\\left(\\frac{80000}{143{,}445}\\right)^{1/3}=8{,}2313\\,\\mathrm K,\\\\T_{s,1}&=108{,}2313\\,^{\\circ}\\mathrm C,\\\\h_{b,1}&=\\frac{80000}{8{,}2313}=9719\\,\\mathrm{W/(m^2K)}.\\end{aligned}\n$$",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES04",
            "note": "Original practice data and model; solution step: Invert the Rohsenow relation"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.4.1 to 10.4.2, Eq. 10.5, 10.6 and Table 10.1; 660 to 663 (printed pages)."
          }
        ],
        "hint": "First check whether geometry and flow conditions fit the relation you plan to use.",
        "rationale": {
          "whyThisMethod": "The supplied data and physical conditions determine this relation. Once the model fits, we can substitute values with a consistent length scale and units.",
          "commonPitfall": "Choosing a familiar correlation without checking geometry, property temperature, or the flow range."
        }
      },
      {
        "id": "up3-es04-s3",
        "title": "Double the power at fixed area",
        "content": "Doubling power doubles heat flux, but superheat rises only by the cube root of two. The boiling coefficient also rises. Keeping the original coefficient would incorrectly imply a linear superheat change. The ratio method works while pressure, surface condition, and nucleate boiling stay unchanged.\n\n$$\n\\Delta T_{e,2}=2^{1/3}\\Delta T_{e,1}=10{,}3708\\,\\mathrm K,\\qquad T_{s,2}=110{,}3708\\,^{\\circ}\\mathrm C\n$$",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES04",
            "note": "Original practice data and model; solution step: Double the power at fixed area"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.4.1 to 10.4.2, Eq. 10.5, 10.6 and Table 10.1; 660 to 663 (printed pages)."
          }
        ]
      },
      {
        "id": "up3-es04-s4",
        "title": "Apply the question-defined flux limit",
        "content": "The given critical-flux relation gives about 1.259 megawatts per square metre. Multiply by 0.40, then by active area for the power limit. Invert Rohsenow again to estimate surface temperature at that point. Do not take 40% of surface temperature: the criterion applies to heat flux.\n\n$$\n\\begin{aligned}q_{CHF}^{\\prime\\prime}&=1{,}25865\\times10^6\\,\\mathrm{W/m^2},\\\\q_{batas}^{\\prime\\prime}&=0{,}40q_{CHF}^{\\prime\\prime}=5{,}03459\\times10^5\\,\\mathrm{W/m^2},\\\\q_{batas}&=q_{batas}^{\\prime\\prime}A=5034{,}59\\,\\mathrm W,\\\\T_{s,batas}&=100+\\left(\\frac{503458{,}6}{143{,}445}\\right)^{1/3}=115{,}197\\,^{\\circ}\\mathrm C.\\end{aligned}\n$$",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES04",
            "note": "Original practice data and model; solution step: Apply the question-defined flux limit"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.4.1 to 10.4.2, Eq. 10.5, 10.6 and Table 10.1; 660 to 663 (printed pages)."
          }
        ]
      },
      {
        "id": "up3-es04-s5",
        "title": "Check what the design result means",
        "content": "The initial flux is only 6.36% of the estimated critical flux. Before applying the result, check surface condition, liquid supply, and operating pressure. Fouling or poor wetting can alter local temperatures. Both correlations have empirical uncertainty. The model also omits warm-up and transient thermal response.\n\n$$\n\\frac{q_1^{\\prime\\prime}}{q_{CHF}^{\\prime\\prime}}=0{,}06356=6{,}36\\%\n$$\n\n**Check the result:**\n\n- The 40% criterion is a question-specific choice, not a universal safe limit.\n- Take a cube root when solving superheat from heat flux.\n- The steady model does not describe the onset of boiling or start-up.",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES04",
            "note": "Original practice data and model; solution step: Check what the design result means"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.4.1 to 10.4.2, Eq. 10.5, 10.6 and Table 10.1; 660 to 663 (printed pages)."
          }
        ]
      }
    ],
    "finalAnswer": "$$\n\\boxed{\\begin{aligned}T_{s,800\\,W}&=108{,}23\\,^{\\circ}\\mathrm C,\\\\T_{s,1600\\,W}&=110{,}37\\,^{\\circ}\\mathrm C,\\\\q_{batas}&=5{,}035\\,\\mathrm{kW},\\\\T_{s,batas}&=115{,}20\\,^{\\circ}\\mathrm C.\\end{aligned}}\n$$",
    "takeaway": "Check model choice, units, heat-flow direction, and result limits before drawing a conclusion."
  },
  "up3-es05": {
    "title": "Condensing plate and the waveless-film limit",
    "source": "UP3 mock · Essay 5",
    "sourceNotes": [
      "Original practice question from the Perpan UP3 mock, not an official paper or an official exam prediction.",
      "Values and package pairings follow the original source; the solution adds the engineering analysis structure and model checks."
    ],
    "known": "Steam condenses on one cold vertical face. Condensate drains downward and builds a thicker film toward the lower edge.",
    "assumptions": [
      "Use pure saturated vapour, a uniform wall temperature, and gravity-driven film flow.",
      "Ignore vapour shear, noncondensable gases, and wall resistance.",
      "Use the given liquid film-temperature properties and saturation vapour properties.",
      "Use corrected latent heat consistently, then check the assumed waveless-film range."
    ],
    "tags": [
      "Condensation",
      "UP3 mock"
    ],
    "statement": "Pure saturated steam at $100^\\circ\\mathrm C$ condenses on one face of a vertical plate of height $L=0.080\\,\\mathrm m$ and width $b=0.30\\,\\mathrm m$. The wall stays at $97^\\circ\\mathrm C$. Ignore vapour shear, other gases, and wall resistance. The supplied liquid properties approximate the film state at $98.5^\\circ\\mathrm C$; vapour density and latent heat use $100^\\circ\\mathrm C$. Use the Nusselt model with corrected latent heat. A waveless film requires $Re_\\delta\\le30$.",
    "given": [
      "$L$ = 0.08 m. Height measured from the upper edge.",
      "$b$ = 0.3 m. Width; only one active face.",
      "$T_{sat}$ = 100 °C. Supplied practice data.",
      "$T_s$ = 97 °C. Supplied practice data.",
      "$\\rho_l$ = 962 kg/m³. Supplied practice data.",
      "$\\rho_v$ = 0.598 kg/m³. Supplied practice data.",
      "$\\mu_l$ = 0.000286 Pa s. Supplied practice data.",
      "$k_l$ = 0.68 W/(m K). Supplied practice data.",
      "$c_{p,l}$ = 4215 J/(kg K). Supplied practice data.",
      "$h_{fg}$ = 2257000 J/kg. Supplied practice data.",
      "$g$ = 9.81 m/s². Supplied practice data."
    ],
    "asked": "**a.** Find $h_{fg}^{\\prime}$, the average coefficient, and total heat transfer from the active face.\n\n**b.** Find condensate rate and $Re_\\delta$. Check the waveless-film assumption.\n\n**c.** Find the lower-edge local coefficient and film thickness using $h_L=3\\bar h_L/4$ and $\\delta_L=k_l/h_L$.\n\n**d.** With fixed temperatures, width, and properties, find the largest height satisfying $Re_\\delta\\le30$. Assess a proposed $0.12\\,\\mathrm m$ plate.",
    "simulation": {
      "title": "System schematic",
      "caption": "The schematic follows the stated conditions. Labels and heat-flow directions support the analysis; dimensions are not drawn to scale.",
      "params": []
    },
    "steps": [
      {
        "id": "up3-es05-s1",
        "title": "Set the film model and driving difference",
        "content": "Condensing vapour releases heat that crosses the liquid film toward the colder wall. The driving difference is 3 K and active area is 0.024 square metres. Gravity drains the film downward. Corrected latent heat accounts for condensate cooling. The correction is small here, but use it consistently.\n\n$$\nh_{fg}^{\\prime}=h_{fg}+0.68c_{p,l}\\Delta T=2\\,257\\,000+0.68(4215)(3)=2\\,265\\,598.6\\ \\mathrm{J/kg}\n$$",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES05",
            "note": "Original practice data and model; solution step: Set the film model and driving difference"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.7 to 10.8, Eq. 10.27 to 10.36; 675 to 680."
          }
        ]
      },
      {
        "id": "up3-es05-s2",
        "title": "Find the mean coefficient and heat rate",
        "content": "The Nusselt relation uses plate height and already returns a height-averaged coefficient. Do not integrate it again for total heat rate. Liquid properties use the film temperature; vapour density and latent heat use saturation conditions. A coefficient near 16.52 kW/(m² K) combines with small area and temperature difference to give about 1.19 kW.\n\n$$\n\\bar h_L=0.943\\left[\\frac{g\\rho_l(\\rho_l-\\rho_v)k_l^3h_{fg}^{\\prime}}{\\mu_l\\Delta T L}\\right]^{1/4}=16\\,518.94\\ \\mathrm{W/(m^2K)}\n$$\n\n$$\nq=\\bar h_L Lb\\Delta T=1189.36\\ \\mathrm W\n$$",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES05",
            "note": "Original practice data and model; solution step: Find the mean coefficient and heat rate"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.7 to 10.8, Eq. 10.27 to 10.36; 675 to 680."
          }
        ],
        "hint": "First check whether geometry and flow conditions fit the relation you plan to use.",
        "rationale": {
          "whyThisMethod": "The supplied data and physical conditions determine this relation. Once the model fits, we can substitute values with a consistent length scale and units.",
          "commonPitfall": "Choosing a familiar correlation without checking geometry, property temperature, or the flow range."
        }
      },
      {
        "id": "up3-es05-s3",
        "title": "Check condensate flow and the film regime",
        "content": "Follow the specified textbook model by dividing total heat rate by corrected latent heat. All condensate reaches the lower edge, where the film Reynolds number is largest. The result is below thirty, which supports the waveless assumption. This film Reynolds number uses condensate flow per width; it is not a pipe Reynolds number.\n\n$$\n\\dot m=\\frac{q}{h_{fg}^{\\prime}}=5.24967\\times10^{-4}\\ \\mathrm{kg/s},\\qquad Re_\\delta=\\frac{4\\dot m}{\\mu_l b}=24.474<30\n$$\n\n$$\n\\dot m=1.88988\\ \\mathrm{kg/h}\n$$",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES05",
            "note": "Original practice data and model; solution step: Check condensate flow and the film regime"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.7 to 10.8, Eq. 10.27 to 10.36; 675 to 680."
          }
        ]
      },
      {
        "id": "up3-es05-s4",
        "title": "Distinguish local and average coefficients",
        "content": "The film thickens downstream, so the local coefficient falls. Its lower-edge value is therefore below the height average. Use the supplied three-quarter relation, then calculate film thickness from local conduction resistance. Using the average coefficient here would underestimate local thickness. The result is small compared with plate height, consistent with a thin film.\n\n$$\nh_L=\\frac34\\bar h_L=12\\,389.20\\ \\mathrm{W/(m^2K)},\\qquad\\delta_L=\\frac{0.680}{12\\,389.20}=5.48865\\times10^{-5}\\ \\mathrm m\n$$",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES05",
            "note": "Original practice data and model; solution step: Distinguish local and average coefficients"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.7 to 10.8, Eq. 10.27 to 10.36; 675 to 680."
          }
        ]
      },
      {
        "id": "up3-es05-s5",
        "title": "Find the height limit and assess the proposal",
        "content": "At fixed state, average coefficient scales with height to minus one quarter, while area scales with height. Heat rate, condensate flow, and film Reynolds therefore scale with height to three quarters. The waveless limit gives about 0.105 m. A 0.12 m plate gives Reynolds about 33.17 and needs a wave-aware model. Condensation does not stop at that threshold.\n\n$$\nL_{max}=0.080\\left(\\frac{30}{24.474}\\right)^{4/3}=0.104949\\ \\mathrm m,\\qquad Re_{\\delta,0.12}=24.474\\left(\\frac{0.12}{0.08}\\right)^{3/4}=33.172\n$$\n\n**Check the result:**\n\n- $T_s<T_{sat}$ gives heat flow from steam to the wall.\n- $Re_\\delta=24.47<30$ supports the base waveless model.\n- $Ja=0.00560$ and $Pr=1.773$ make the latent correction small.\n- Do not apply the ideal local expression exactly at the singular upper edge.",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES05",
            "note": "Original practice data and model; solution step: Find the height limit and assess the proposal"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.7 to 10.8, Eq. 10.27 to 10.36; 675 to 680."
          }
        ]
      }
    ],
    "finalAnswer": "$$\n\\boxed{\\begin{aligned}q&=1.189\\ \\mathrm{kW}\\\\\\dot m&=1.890\\ \\mathrm{kg/h}\\\\\\delta_L&=54.89\\ \\mu\\mathrm m\\\\L_{max}&=0.1049\\ \\mathrm m\\end{aligned}}\n$$",
    "takeaway": "Check model choice, units, heat-flow direction, and result limits before drawing a conclusion."
  },
  "up3-es06": {
    "title": "Rearrange condenser tubes",
    "source": "UP3 mock · Essay 6",
    "sourceNotes": [
      "Original practice question from the Perpan UP3 mock, not an official paper or an official exam prediction.",
      "Values and package pairings follow the original source; the solution adds the engineering analysis structure and model checks."
    ],
    "known": "Condensate from upper tubes drains onto lower tubes. We compare one six-tube column with two separate three-tube columns at the same total area.",
    "assumptions": [
      "Use pure saturated vapour and uniform tube-wall temperature.",
      "Use outside diameter for outside condensation and ignore end areas.",
      "Use the question-specified empirical minus-one-sixth column relation.",
      "Treat separate columns as having no cross-column condensate drainage, with the same total area and supplied properties."
    ],
    "tags": [
      "Condensation",
      "UP3 mock"
    ],
    "statement": "Six smooth horizontal tubes form one vertical column. Each has outside diameter $D=0.025\\,\\mathrm m$, length $\\ell=1.20\\,\\mathrm m$, and uniform temperature $80^\\circ\\mathrm C$. Pure saturated steam at $100^\\circ\\mathrm C$ condenses outside them. Use $C=0.729$ for a single tube and the empirical whole-column mean $\\bar h_N=\\bar h_1N^{-1/6}$. Ignore vapour shear and wall resistance. Supplied liquid properties approximate the film state at $90^\\circ\\mathrm C$. Vapour supply and wall cooling can maintain the stated temperatures.",
    "given": [
      "$N$ = 6 tubes. Count in one vertical column.",
      "$D$ = 0.025 m. Supplied practice data.",
      "$\\ell$ = 1.2 m. Supplied practice data.",
      "$T_{sat}$ = 100 °C. Supplied practice data.",
      "$T_s$ = 80 °C. Supplied practice data.",
      "$\\rho_l$ = 965.3 kg/m³. Supplied practice data.",
      "$\\rho_v$ = 0.598 kg/m³. Supplied practice data.",
      "$\\mu_l$ = 0.000315 Pa s. Supplied practice data.",
      "$k_l$ = 0.677 W/(m K). Supplied practice data.",
      "$c_{p,l}$ = 4205 J/(kg K). Supplied practice data.",
      "$h_{fg}$ = 2257000 J/kg. Supplied practice data.",
      "$g$ = 9.81 m/s². Supplied practice data."
    ],
    "asked": "**a.** Find corrected latent heat, the top-tube coefficient, and the whole-column mean.\n\n**b.** Find total heat-transfer and condensate rates for all six tubes.\n\n**c.** Rearrange the tubes as two separate columns of three, with no drainage between columns. Find new heat rate and percentage gain.\n\n**d.** Find the overestimate if every tube in the original column uses the single-tube coefficient. Explain model limits and the effect of air entering the condenser.",
    "simulation": {
      "title": "System schematic",
      "caption": "The schematic follows the stated conditions. Labels and heat-flow directions support the analysis; dimensions are not drawn to scale.",
      "params": []
    },
    "steps": [
      {
        "id": "up3-es06-s1",
        "title": "Match the relation to the condensing surface",
        "content": "Condensation occurs outside horizontal tubes, so use outside diameter and the given constant 0.729. A vertical-plate or inside-tube constant would describe a different geometry. The driving difference is 20 K and liquid film temperature is 90 °C. Apply the latent-heat correction for condensate cooling.\n\n$$\nh_{fg}^{\\prime}=2\\,257\\,000+0.68(4205)(20)=2\\,314\\,188\\ \\mathrm{J/kg}\n$$",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES06",
            "note": "Original practice data and model; solution step: Match the relation to the condensing surface"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.9, Eq. 10.46 and 10.49; 10.7, Eq. 10.27; 678, 684 to 688."
          }
        ]
      },
      {
        "id": "up3-es06-s2",
        "title": "Account for drainage from upper tubes",
        "content": "The top tube receives no condensate from another tube. Lower tubes receive drainage that thickens their films. The column relation reduces the average coefficient by six to minus one sixth. Its result is a whole-column mean, not the local value on tube six. Keep the given empirical exponent rather than replacing it with the continuous-film minus-one-quarter model.\n\n$$\n\\bar h_1=0.729\\left[\\frac{g\\rho_l(\\rho_l-\\rho_v)k_l^3h_{fg}^{\\prime}}{\\mu_l\\Delta T D}\\right]^{1/4}=10\\,414.29\\ \\mathrm{W/(m^2K)}\n$$\n\n$$\n\\bar h_6=10\\,414.29(6)^{-1/6}=7725.70\\ \\mathrm{W/(m^2K)}\n$$",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES06",
            "note": "Original practice data and model; solution step: Account for drainage from upper tubes"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.9, Eq. 10.46 and 10.49; 10.7, Eq. 10.27; 678, 684 to 688."
          }
        ],
        "hint": "First check whether geometry and flow conditions fit the relation you plan to use.",
        "rationale": {
          "whyThisMethod": "The supplied data and physical conditions determine this relation. Once the model fits, we can substitute values with a consistent length scale and units.",
          "commonPitfall": "Choosing a familiar correlation without checking geometry, property temperature, or the flow range."
        }
      },
      {
        "id": "up3-es06-s3",
        "title": "Find total heat and condensate flow",
        "content": "Add the outside curved areas of all six tubes. The mean column coefficient already accounts for drainage, so do not multiply by tube count again outside the total area. Heat transfer is about 87.38 kW, giving about 135.92 kg/h of condensate in the stated corrected-latent model. The result assumes effective drainage without flooding.\n\n$$\nA=6\\pi D\\ell=0.565487\\ \\mathrm{m^2},\\quad q=\\bar h_6A\\Delta T=87\\,375.60\\ \\mathrm W\n$$\n\n$$\n\\dot m=\\frac{q}{h_{fg}^{\\prime}}=0.0377565\\ \\mathrm{kg/s}=135.923\\ \\mathrm{kg/h}\n$$",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES06",
            "note": "Original practice data and model; solution step: Find total heat and condensate flow"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.9, Eq. 10.46 and 10.49; 10.7, Eq. 10.27; 678, 684 to 688."
          }
        ]
      },
      {
        "id": "up3-es06-s4",
        "title": "Compare two shorter columns",
        "content": "Tube count, diameter, length, and total area stay fixed. Each column now has only three tubes receiving mutual drainage. Apply the three-tube mean to both identical columns. Heat transfer rises by about 12.25% because thinner films raise the coefficient, not because area increases. Keep the columns sufficiently separate for the stated drainage condition.\n\n$$\n\\bar h_3=\\bar h_1(3)^{-1/6}=8671.80\\ \\mathrm{W/(m^2K)},\\qquad q_{baru}=98\\,075.79\\ \\mathrm W\n$$\n\n$$\n\\frac{q_{baru}}{q_{awal}}=\\left(\\frac63\\right)^{1/6}=1.122462\n$$",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES06",
            "note": "Original practice data and model; solution step: Compare two shorter columns"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.9, Eq. 10.46 and 10.49; 10.7, Eq. 10.27; 678, 684 to 688."
          }
        ]
      },
      {
        "id": "up3-es06-s5",
        "title": "Check the single-tube overestimate",
        "content": "Giving every tube the top-tube coefficient neglects accumulated condensate and overpredicts heat rate by about 34.80%. Air adds a vapour-transport resistance and tends to reduce real performance. Do not transfer the vertical-plate Reynolds cutoff directly to this tube bank. Detailed design also needs tube spacing, vapour flow, drainage, and other resistances.\n\n$$\n\\text{overestimate}=\\left(\\frac{\\bar h_1}{\\bar h_6}-1\\right)100\\%=\\left(6^{1/6}-1\\right)100\\%=34.80\\%\n$$\n\n**Check the result:**\n\n- Both arrangements have the same tube count and total area.\n- $\\bar h_6<\\bar h_3<\\bar h_1$ matches the drainage effect.\n- Liquid properties use 90 °C; vapour properties use saturation temperature.\n- Do not mix the specified empirical exponent with the continuous-film exponent.",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES06",
            "note": "Original practice data and model; solution step: Check the single-tube overestimate"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.9, Eq. 10.46 and 10.49; 10.7, Eq. 10.27; 678, 684 to 688."
          }
        ]
      }
    ],
    "finalAnswer": "$$\n\\boxed{\\begin{aligned}q_{6\\;pipa}&=87.38\\ \\mathrm{kW}\\\\\\dot m&=135.92\\ \\mathrm{kg/h}\\\\q_{2\\times3}&=98.08\\ \\mathrm{kW}\\\\\\text{increase}&=12.25\\%\\end{aligned}}\n$$",
    "takeaway": "Check model choice, units, heat-flow direction, and result limits before drawing a conclusion."
  },
  "up3-es07": {
    "title": "Size an exchanger with fouling",
    "source": "UP3 mock · Essay 7",
    "sourceNotes": [
      "Original practice question from the Perpan UP3 mock, not an official paper or an official exam prediction.",
      "Values and package pairings follow the original source; the solution adds the engineering analysis structure and model checks."
    ],
    "known": "Oil transfers heat to water across a plate. The oil outlet target fixes the heat duty. We compare the required area before and after fouling and under two flow arrangements.",
    "assumptions": [
      "Use steady energy balances with no heat loss or phase change.",
      "Keep mass flows and specific heats fixed.",
      "Add convection, wall, and fouling resistances on the same reference area.",
      "Use ideal counterflow or parallel-flow terminal differences with correction factor one."
    ],
    "tags": [
      "Heat exchangers",
      "UP3 mock"
    ],
    "statement": "An ideal counterflow plate heat exchanger cools oil from $120^\\circ\\mathrm C$ to $70^\\circ\\mathrm C$. Oil flow is $0.80\\,\\mathrm{kg/s}$ with $c_{p,h}=2200\\,\\mathrm{J/(kg\\,K)}$. Water enters at $25^\\circ\\mathrm C$ with flow $0.60\\,\\mathrm{kg/s}$ and $c_{p,c}=4180\\,\\mathrm{J/(kg\\,K)}$. Both sides use the same reference area. Plate thickness is $1.0\\,\\mathrm{mm}$ and conductivity is $16\\,\\mathrm{W/(m\\,K)}$. Use the supplied coefficients and fouling resistances. Assume steady state, fixed specific heats, no phase change, and no heat loss. The ideal arrangement has correction factor one.",
    "given": [
      "$\\dot m_h$ = 0.8 kg/s. Supplied practice data.",
      "$c_{p,h}$ = 2200 J/(kg K). Supplied practice data.",
      "$T_{h,i}$ = 120 °C. Supplied practice data.",
      "$T_{h,o}$ = 70 °C. Supplied practice data.",
      "$\\dot m_c$ = 0.6 kg/s. Supplied practice data.",
      "$c_{p,c}$ = 4180 J/(kg K). Supplied practice data.",
      "$T_{c,i}$ = 25 °C. Supplied practice data.",
      "$h_h$ = 500 W/(m² K). Supplied practice data.",
      "$h_c$ = 1600 W/(m² K). Supplied practice data.",
      "$\\delta_w$ = 0.001 m. Supplied practice data.",
      "$k_w$ = 16 W/(m K). Supplied practice data.",
      "$R_{f,h}^{\\prime\\prime}$ = 0.0002 m² K/W. Supplied practice data.",
      "$R_{f,c}^{\\prime\\prime}$ = 0.0001 m² K/W. Supplied practice data."
    ],
    "asked": "**a.** Find heat rate, both heat-capacity rates, and water outlet temperature.\n\n**b.** Find $U$ with and without fouling. Show every resistance on the same area basis.\n\n**c.** Find counterflow LMTD and the area needed with fouling. How much larger is this than the clean area?\n\n**d.** For parallel flow with the same outlet targets, find required area and assess whether the target is thermally possible.",
    "simulation": {
      "title": "System schematic",
      "caption": "The schematic follows the stated conditions. Labels and heat-flow directions support the analysis; dimensions are not drawn to scale.",
      "params": []
    },
    "steps": [
      {
        "id": "up3-es07-s1",
        "title": "Start with the energy balance",
        "content": "Oil inlet and outlet temperatures determine the heat duty directly. Multiply each mass flow by its specific heat for the heat-capacity rate. Oil has the smaller capacity rate despite its larger mass flow. With no environmental loss, water receives all the heat that oil releases. The water outlet follows from that balance.\n\n$$\nC_h=0.80(2200)=1760\\ \\mathrm{W/K},\\quad C_c=0.60(4180)=2508\\ \\mathrm{W/K}\n$$\n\n$$\nq=1760(120-70)=88\\,000\\ \\mathrm W,\\qquad T_{c,o}=25+\\frac{88\\,000}{2508}=60.0877^\\circ\\mathrm C\n$$",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES07",
            "note": "Original practice data and model; solution step: Start with the energy balance"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 11.2 to 11.3 and 11.5; 708 to 718, 730 to 739."
          }
        ]
      },
      {
        "id": "up3-es07-s2",
        "title": "Add resistances on one area basis",
        "content": "Heat crosses hot-side convection, hot fouling, the plate, cold fouling, and cold-side convection in series. Equal reference areas let us add the area-specific resistances directly. A thick-walled tube would need an area-basis conversion. For the clean case, remove only the two fouling terms. Fouling lowers the overall coefficient.\n\n$$\n\\frac1U=\\frac1{500}+0.00020+\\frac{0.001}{16}+0.00010+\\frac1{1600}=0.0029875\\ \\mathrm{m^2K/W}\n$$\n\n$$\nU=334.728\\ \\mathrm{W/(m^2K)},\\qquad U_{bersih}=372.093\\ \\mathrm{W/(m^2K)}\n$$",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES07",
            "note": "Original practice data and model; solution step: Add resistances on one area basis"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 11.2 to 11.3 and 11.5; 708 to 718, 730 to 739."
          }
        ],
        "hint": "First check whether geometry and flow conditions fit the relation you plan to use.",
        "rationale": {
          "whyThisMethod": "The supplied data and physical conditions determine this relation. Once the model fits, we can substitute values with a consistent length scale and units.",
          "commonPitfall": "Choosing a familiar correlation without checking geometry, property temperature, or the flow range."
        }
      },
      {
        "id": "up3-es07-s3",
        "title": "Pair temperatures at the same end",
        "content": "In counterflow, the oil inlet shares an end with the water outlet. The other end pairs oil outlet with water inlet. Both driving differences must remain positive. LMTD must lie between those two differences, which provides a useful sign and pairing check. The inlet-temperature difference alone is not the mean driving difference.\n\n$$\n\\Delta T_1=120-60.0877=59.9123\\ \\mathrm K,\\quad\\Delta T_2=70-25=45\\ \\mathrm K\n$$\n\n$$\n\\Delta T_{lm}=\\frac{59.9123-45}{\\ln(59.9123/45)}=52.1009\\ \\mathrm K\n$$",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES07",
            "note": "Original practice data and model; solution step: Pair temperatures at the same end"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 11.2 to 11.3 and 11.5; 708 to 718, 730 to 739."
          }
        ]
      },
      {
        "id": "up3-es07-s4",
        "title": "Find the fouled area and its increase",
        "content": "Once duty, overall coefficient, and LMTD are known, solve the heat-transfer relation for area. Keep the duty and terminal temperatures fixed when comparing clean and fouled cases. Only the coefficient changes. The supplied fouling adds about 11.16% to area. This result excludes extra design allowances and pressure-drop limits.\n\n$$\nA=\\frac{88\\,000}{334.728(52.1009)}=5.04597\\ \\mathrm{m^2},\\quad A_{bersih}=4.53927\\ \\mathrm{m^2}\n$$\n\n$$\n\\frac{A-A_{bersih}}{A_{bersih}}\\times100\\%=11.16\\%\n$$",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES07",
            "note": "Original practice data and model; solution step: Find the fouled area and its increase"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 11.2 to 11.3 and 11.5; 708 to 718, 730 to 739."
          }
        ]
      },
      {
        "id": "up3-es07-s5",
        "title": "Compare parallel flow",
        "content": "With parallel flow, both streams enter at the same end. The inlet difference is 95 K and the outlet difference remains positive at about 9.91 K, so the target is possible. The lower LMTD requires more area for the same duty and coefficient. Recalculate LMTD after changing flow direction; the old mean cannot carry over.\n\n$$\n\\Delta T_{lm,\\parallel}=\\frac{95-9.91228}{\\ln(95/9.91228)}=37.6477\\ \\mathrm K\n$$\n\n$$\nA_{\\parallel}=\\frac{88\\,000}{334.728(37.6477)}=6.98316\\ \\mathrm{m^2}=1.38391A_{counter}\n$$\n\n**Check the result:**\n\n- Both sides give $C_h\\Delta T_h=C_c\\Delta T_c=88\\,\\mathrm{kW}$.\n- $45<\\Delta T_{lm}<59.9123\\,\\mathrm K$.\n- Fouling lowers the coefficient and raises area for the same target.\n- Effectiveness is $0.5263<1$.",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES07",
            "note": "Original practice data and model; solution step: Compare parallel flow"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 11.2 to 11.3 and 11.5; 708 to 718, 730 to 739."
          }
        ]
      }
    ],
    "finalAnswer": "$$\n\\boxed{\\begin{aligned}q&=88.00\\ \\mathrm{kW}\\\\T_{c,o}&=60.09^\\circ\\mathrm C\\\\A_{counter}&=5.046\\ \\mathrm{m^2}\\\\A_{\\parallel}&=6.983\\ \\mathrm{m^2}\\end{aligned}}\n$$",
    "takeaway": "Check model choice, units, heat-flow direction, and result limits before drawing a conclusion."
  },
  "up3-es08": {
    "title": "Rate an existing exchanger with NTU",
    "source": "UP3 mock · Essay 8",
    "sourceNotes": [
      "Original practice question from the Perpan UP3 mock, not an official paper or an official exam prediction.",
      "Values and package pairings follow the original source; the solution adds the engineering analysis structure and model checks."
    ],
    "known": "The exchanger area and inlet states are known, but both outlet temperatures are unknown. We rate its current performance and find the area for a warmer oil outlet.",
    "assumptions": [
      "Use steady energy balances with no environmental heat loss or phase change.",
      "Keep heat-capacity rates and the supplied overall coefficient fixed.",
      "Use the effectiveness relation for the actual counterflow or parallel-flow arrangement.",
      "When resizing, hold the coefficient fixed as the question states and check both terminal temperature differences."
    ],
    "tags": [
      "Heat exchangers",
      "UP3 mock"
    ],
    "statement": "A counterflow heat exchanger has area $A=3.00\\,\\mathrm{m^2}$ and overall coefficient $U=480\\,\\mathrm{W/(m^2K)}$. Hot water enters at $90^\\circ\\mathrm C$ with flow $0.70\\,\\mathrm{kg/s}$ and $c_{p,h}=4180\\,\\mathrm{J/(kg\\,K)}$. Cold oil enters at $25^\\circ\\mathrm C$ with flow $1.10\\,\\mathrm{kg/s}$ and $c_{p,c}=2100\\,\\mathrm{J/(kg\\,K)}$. Both outlet temperatures are unknown. Assume steady state, no phase change, no heat loss, and fixed properties. Keep $U$ fixed when assessing a larger exchanger.",
    "given": [
      "$A$ = 3 m². Supplied practice data.",
      "$U$ = 480 W/(m² K). Supplied practice data.",
      "$\\dot m_h$ = 0.7 kg/s. Supplied practice data.",
      "$c_{p,h}$ = 4180 J/(kg K). Supplied practice data.",
      "$T_{h,i}$ = 90 °C. Supplied practice data.",
      "$\\dot m_c$ = 1.1 kg/s. Supplied practice data.",
      "$c_{p,c}$ = 2100 J/(kg K). Supplied practice data.",
      "$T_{c,i}$ = 25 °C. Supplied practice data.",
      "$T_{c,o,target}$ = 60 °C. Target in part d."
    ],
    "asked": "**a.** Find $C_{min}$, $C_{max}$, $C_r$, and NTU. Explain why this method fits the available data.\n\n**b.** Find effectiveness, heat rate, and both counterflow outlet temperatures.\n\n**c.** With the same area and $U$, find parallel-flow heat rate and compare it with counterflow.\n\n**d.** The oil must leave at $60^\\circ\\mathrm C$ in counterflow. Find the required area, hot-water outlet temperature, and thermal feasibility.",
    "simulation": {
      "title": "System schematic",
      "caption": "The schematic follows the stated conditions. Labels and heat-flow directions support the analysis; dimensions are not drawn to scale.",
      "params": []
    },
    "steps": [
      {
        "id": "up3-es08-s1",
        "title": "Convert stream data to heat-capacity rates",
        "content": "Unknown outlets prevent a direct LMTD calculation, but known area and coefficient give conductance. Effectiveness-NTU uses those inputs without guessing outlets first. Calculate each stream capacity rate. Oil has the smaller value despite its larger mass flow, so it undergoes the greater temperature change for a shared heat rate.\n\n$$\nC_h=0.70(4180)=2926\\ \\mathrm{W/K},\\quad C_c=1.10(2100)=2310\\ \\mathrm{W/K}\n$$\n\n$$\nC_{min}=2310,\\quad C_{max}=2926\\ \\mathrm{W/K},\\quad C_r=0.789474,\\quad NTU=\\frac{480(3)}{2310}=0.623377\n$$",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES08",
            "note": "Original practice data and model; solution step: Convert stream data to heat-capacity rates"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 11.4 to 11.5, Table 11.3 to 11.4; 722 to 739."
          }
        ]
      },
      {
        "id": "up3-es08-s2",
        "title": "Use the relation for counterflow",
        "content": "Choose the counterflow relation for a capacity ratio different from one. Flow arrangement affects effectiveness even when area and capacities are unchanged. Effectiveness near 0.40 means the exchanger transfers 40% of the inlet-defined maximum. It does not mean the remaining 60% leaks to the surroundings; this model has no external heat loss.\n\n$$\n\\varepsilon=\\frac{1-e^{-NTU(1-C_r)}}{1-C_re^{-NTU(1-C_r)}}=0.399807\n$$\n\n$$\nq_{max}=2310(90-25)=150\\,150\\ \\mathrm W,\\quad q=\\varepsilon q_{max}=60\\,031.06\\ \\mathrm W\n$$",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES08",
            "note": "Original practice data and model; solution step: Use the relation for counterflow"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 11.4 to 11.5, Table 11.3 to 11.4; 722 to 739."
          }
        ],
        "hint": "First check whether geometry and flow conditions fit the relation you plan to use.",
        "rationale": {
          "whyThisMethod": "The supplied data and physical conditions determine this relation. Once the model fits, we can substitute values with a consistent length scale and units.",
          "commonPitfall": "Choosing a familiar correlation without checking geometry, property temperature, or the flow range."
        }
      },
      {
        "id": "up3-es08-s3",
        "title": "Recover both outlet temperatures",
        "content": "Divide heat rate by each stream heat-capacity rate. Subtract the resulting temperature drop from the hot inlet and add the rise to the cold inlet. Check that both stream balances agree. Also compare temperatures at each physical end: hot inlet against cold outlet, and hot outlet against cold inlet. Both driving differences remain positive.\n\n$$\nT_{h,o}=90-\\frac{60\\,031.06}{2926}=69.4836^\\circ\\mathrm C\n$$\n\n$$\nT_{c,o}=25+\\frac{60\\,031.06}{2310}=50.9875^\\circ\\mathrm C\n$$",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES08",
            "note": "Original practice data and model; solution step: Recover both outlet temperatures"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 11.4 to 11.5, Table 11.3 to 11.4; 722 to 739."
          }
        ]
      },
      {
        "id": "up3-es08-s4",
        "title": "Compare parallel flow at the same area",
        "content": "Changing direction leaves area, coefficient, capacities, and NTU unchanged in this comparison. Replace only the arrangement-specific effectiveness relation, then recalculate heat rate and both outlets. Parallel flow gives about 56.41 kW, less than counterflow. Do not change a single outlet while keeping the old heat rate; both energy balances must follow the new duty.\n\n$$\n\\varepsilon_{\\parallel}=\\frac{1-e^{-NTU(1+C_r)}}{1+C_r}=0.375671\n$$\n\n$$\nq_{\\parallel}=56\\,407.05\\ \\mathrm W,\\quad T_{c,o,\\parallel}=49.4186^\\circ\\mathrm C,\\quad T_{h,o,\\parallel}=70.7221^\\circ\\mathrm C\n$$",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES08",
            "note": "Original practice data and model; solution step: Compare parallel flow at the same area"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 11.4 to 11.5, Table 11.3 to 11.4; 722 to 739."
          }
        ]
      },
      {
        "id": "up3-es08-s5",
        "title": "Find area for the oil outlet target",
        "content": "The oil target fixes the required heat rate first. Divide by the same maximum heat rate to obtain target effectiveness, then invert the counterflow relation for NTU. Convert that NTU into area. Check the hot-water outlet and both terminal differences as well as effectiveness below one. The area estimate assumes the coefficient stays fixed during resizing.\n\n$$\nq_t=2310(60-25)=80\\,850\\ \\mathrm W,\\quad\\varepsilon_t=\\frac{80\\,850}{150\\,150}=0.538462\n$$\n\n$$\nNTU_t=\\frac{\\ln[(1-\\varepsilon_tC_r)/(1-\\varepsilon_t)]}{1-C_r}=1.043236,\\quad A_t=\\frac{NTU_tC_{min}}U=5.02057\\ \\mathrm{m^2},\\quad T_{h,o,t}=62.3684^\\circ\\mathrm C\n$$\n\n**Check the result:**\n\n- $0<C_r<1$ and $0<\\varepsilon<1$.\n- $C_h(T_{h,i}-T_{h,o})=C_c(T_{c,o}-T_{c,i})$.\n- Initial terminal differences are about 39.01 K and 44.48 K, both positive.\n- The target gives terminal differences of 30 K and 37.37 K, so heat still flows from hot to cold.",
        "formulaSources": [
          {
            "label": "Original Perpan UP3 mock · ES08",
            "note": "Original practice data and model; solution step: Find area for the oil outlet target"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 11.4 to 11.5, Table 11.3 to 11.4; 722 to 739."
          }
        ]
      }
    ],
    "finalAnswer": "$$\n\\boxed{\\begin{aligned}\\varepsilon&=0.3998\\\\q&=60.03\\ \\mathrm{kW}\\\\T_{h,o}&=69.48^\\circ\\mathrm C\\\\T_{c,o}&=50.99^\\circ\\mathrm C\\\\A_{60^\\circ C}&=5.021\\ \\mathrm{m^2}\\end{aligned}}\n$$",
    "takeaway": "Check model choice, units, heat-flow direction, and result limits before drawing a conclusion."
  }
};

export const up3MockTranslations: Record<string, MockExamTranslation> = {
  "up3-mc": {
    "title": "UP3 · Multiple choice",
    "term": "UP-3",
    "aliases": [
      "UP3",
      "UP 3"
    ],
    "description": "40 questions across four topics. All questions come from the existing Perpan mock.",
    "instructions": [
      "Prepare paper and a calculator. You can keep the formula sheet open.",
      "Practice time is 60 minutes. It follows the original mock and is not a claim about official UP3 duration.",
      "Attempt every question. Solutions open after you finish the session.",
      "Choose one answer for each question. Each correct choice earns one point."
    ],
    "formulaSheet": up3FormulaSheetEn,
    "sources": [
      {
        "label": "UP1 essays 2025/2026",
        "note": "Exam-format reference used by the original mock; mock questions remain original practice exercises."
      },
      {
        "label": "UP2 essays 2025/2026",
        "note": "Exam-format reference used by the original mock; mock questions remain original practice exercises."
      },
      {
        "label": "UP3 essays 2025/2026",
        "note": "Exam-format reference used by the original mock; mock questions remain original practice exercises."
      },
      {
        "label": "UP2 multiple choice 2025/2026",
        "note": "Exam-format reference used by the original mock; mock questions remain original practice exercises."
      },
      {
        "label": "MC3 year 2022, question-format reference",
        "note": "Exam-format reference used by the original mock; mock questions remain original practice exercises."
      }
    ],
    "questions": [
      {
        "id": "up3-mc01",
        "title": "What drives the air?",
        "topic": "Free convection",
        "prompt": "A hot plate stands in air with no fan. What drives free convection near the plate?",
        "options": [
          {
            "id": "a",
            "label": "Buoyancy caused by a density difference in a gravitational field.",
            "feedback": "Correct. Heating creates a density difference, and gravity produces buoyancy."
          },
          {
            "id": "b",
            "label": "Wall friction that drives air with no density difference.",
            "feedback": "Wall friction opposes motion; it does not drive this flow."
          },
          {
            "id": "c",
            "label": "Radiation that always forces air to move along the plate.",
            "feedback": "Radiation can transfer energy without driving this buoyant boundary layer."
          },
          {
            "id": "d",
            "label": "Dynamic pressure from a prescribed inlet velocity.",
            "feedback": "A prescribed inlet velocity describes forced convection."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "Heating usually lowers the density of air near the plate. Gravity then produces a buoyancy force, and the warm air rises. Friction resists that motion. A prescribed inlet velocity belongs to forced convection. Radiation may add heat loss, but free convection does not require radiation.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC01",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 9.1 and 9.2; 594 to 599 (printed pages)."
          }
        ]
      },
      {
        "id": "up3-mc02",
        "title": "Choose the property temperature",
        "topic": "Free convection",
        "prompt": "A plate at $60\\,^{\\circ}\\mathrm C$ stands in air at $20\\,^{\\circ}\\mathrm C$. For an ideal gas, what value of $\\beta=1/T_f$ should we use?",
        "options": [
          {
            "id": "a",
            "label": "$0{,}0250\\,\\mathrm{K^{-1}}$",
            "feedback": "The reciprocal of 40 uses Celsius instead of absolute temperature."
          },
          {
            "id": "b",
            "label": "$3{,}19\\times10^{-3}\\,\\mathrm{K^{-1}}$",
            "feedback": "Correct. Convert the film temperature to kelvin before taking its reciprocal."
          },
          {
            "id": "c",
            "label": "$0{,}0500\\,\\mathrm{K^{-1}}$",
            "feedback": "Use the mean film temperature in kelvin, not the ambient Celsius temperature."
          },
          {
            "id": "d",
            "label": "$1{,}67\\times10^{-2}\\,\\mathrm{K^{-1}}$",
            "feedback": "Use the film temperature in kelvin, not the surface Celsius temperature."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "The film temperature is $T_f=(60+20)/2=40\\,^{\\circ}\\mathrm C=313.15\\,\\mathrm K$. Use absolute temperature: $\\beta=1/313.15=3.19\\times10^{-3}\\,\\mathrm{K^{-1}}$. A temperature difference may use kelvin or Celsius degrees, but the reciprocal temperature requires kelvin.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC02",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 9.2 and 9.6, Eq. 9.25; 597 to 599; 605 (printed pages)."
          }
        ]
      },
      {
        "id": "up3-mc03",
        "title": "Combine Rayleigh and Grashof numbers",
        "topic": "Free convection",
        "prompt": "A plate has $Gr_L=3.0\\times10^8$ and $Pr=0.70$. What is $Ra_L$?",
        "options": [
          {
            "id": "a",
            "label": "$4{,}29\\times10^8$",
            "feedback": "Multiply by Prandtl rather than dividing."
          },
          {
            "id": "b",
            "label": "$3{,}70\\times10^8$",
            "feedback": "Rayleigh is a product, not a sum."
          },
          {
            "id": "c",
            "label": "$2{,}10\\times10^8$",
            "feedback": "Correct. The product is dimensionless."
          },
          {
            "id": "d",
            "label": "$2{,}10\\times10^9$",
            "feedback": "Check the power of ten after multiplying by 0.70."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "Use $Ra_L=Gr_LPr$, so $Ra_L=(3.0\\times10^8)(0.70)=2.10\\times10^8$. All three numbers are dimensionless. The result lies below the approximate $10^9$ transition scale for a vertical plate. Other geometries have different limits.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC03",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 9.5 and 9.6, Eq. 9.23 and 9.25; 603 to 605 (printed pages)."
          }
        ]
      },
      {
        "id": "up3-mc04",
        "title": "Change the plate height",
        "topic": "Free convection",
        "prompt": "A vertical plate grows from height $L$ to $2L$. Gravity, temperature difference, and fluid properties stay fixed. How does $Ra_L$ change?",
        "options": [
          {
            "id": "a",
            "label": "It doubles.",
            "feedback": "Rayleigh depends on the cube of height, not height alone."
          },
          {
            "id": "b",
            "label": "It increases fourfold.",
            "feedback": "The height exponent is three, not two."
          },
          {
            "id": "c",
            "label": "It stays the same.",
            "feedback": "Height changes the balance between buoyancy and diffusion."
          },
          {
            "id": "d",
            "label": "It increases eightfold.",
            "feedback": "Correct. Doubling height multiplies Rayleigh by eight."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "In $Ra_L=g\\beta\\Delta T L^3/(\\nu\\alpha)$, height appears to the third power. Therefore $Ra_{2L}/Ra_L=2^3=8$. The taller plate may enter a new flow regime, so check the correlation range again.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC04",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 9.6, Eq. 9.25; 605 (printed pages)."
          }
        ]
      },
      {
        "id": "up3-mc05",
        "title": "Compare average convection coefficients",
        "topic": "Free convection",
        "prompt": "Use $\\overline{Nu}_L=C Ra_L^{1/4}$. Two vertical plates have the same temperature difference and fluid properties. The second is twice as tall, and both flows remain laminar. What is $\\overline h_2/\\overline h_1$?",
        "options": [
          {
            "id": "a",
            "label": "$2^{-1/4}\\approx0{,}841$",
            "feedback": "Correct. Dividing Nusselt by height leaves an exponent of minus one quarter."
          },
          {
            "id": "b",
            "label": "$2^{1/4}\\approx1{,}189$",
            "feedback": "Remember the height in the denominator of the Nusselt definition."
          },
          {
            "id": "c",
            "label": "$2^{3/4}\\approx1{,}682$",
            "feedback": "That ratio compares Nusselt numbers, not heat-transfer coefficients."
          },
          {
            "id": "d",
            "label": "$2$",
            "feedback": "Doubling area does not double the average coefficient."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "Because $Ra_L\\propto L^3$, we have $\\overline{Nu}_L\\propto L^{3/4}$. But $\\overline h=k\\overline{Nu}_L/L$, so $\\overline h\\propto L^{-1/4}$. The ratio is $2^{-1/4}=0.841$. Total heat transfer can still rise because the taller plate has more area.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC05",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 9.6, Eq. 9.24; 604 to 605 (printed pages)."
          }
        ]
      },
      {
        "id": "up3-mc06",
        "title": "Double the temperature difference",
        "topic": "Free convection",
        "prompt": "In a laminar range, use $\\overline{Nu}_L=C Ra_L^{1/4}$. Area, length, and fluid properties stay fixed. Approximately how much does convection heat transfer increase when the temperature difference doubles?",
        "options": [
          {
            "id": "a",
            "label": "$2$",
            "feedback": "The coefficient also changes with temperature difference."
          },
          {
            "id": "b",
            "label": "$2^{5/4}\\approx2{,}38$",
            "feedback": "Correct. Combine the quarter-power coefficient with the explicit temperature difference."
          },
          {
            "id": "c",
            "label": "$2^{1/4}\\approx1{,}19$",
            "feedback": "That factor describes the coefficient alone."
          },
          {
            "id": "d",
            "label": "$4$",
            "feedback": "The assumed heat-transfer relation has exponent five quarters, not two."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "For fixed geometry, $Ra_L\\propto\\Delta T$, so $\\overline h\\propto(\\Delta T)^{1/4}$. Since $q=\\overline h A\\Delta T$, we obtain $q\\propto(\\Delta T)^{5/4}$. The ratio is $2^{5/4}=2.38$. Both cases must remain in the same laminar range with fixed properties.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC06",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 9.6, Eq. 9.24 and 9.25; 604 to 605 (printed pages)."
          }
        ]
      },
      {
        "id": "up3-mc07",
        "title": "Choose the plate orientation",
        "topic": "Free convection",
        "prompt": "For equal area, temperature-difference magnitude, and fluid, which horizontal faces tend to produce stronger free convection?",
        "options": [
          {
            "id": "a",
            "label": "The lower face of a hot plate and the upper face of a cold plate.",
            "feedback": "Both faces resist buoyant replacement near the wall."
          },
          {
            "id": "b",
            "label": "All orientations always give the same coefficient.",
            "feedback": "Gravity makes orientation matter."
          },
          {
            "id": "c",
            "label": "The upper face of a hot plate and the lower face of a cold plate.",
            "feedback": "Correct. Warm fluid can rise away and cool fluid can fall away."
          },
          {
            "id": "d",
            "label": "The upper face of a hot plate and the upper face of a cold plate.",
            "feedback": "The upper face of a cold plate has a stable density arrangement."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "Warm air above a hot plate can rise away, allowing cooler air to replace it. Below a cold plate, cooled air can fall away. Both arrangements support buoyant motion. The opposite arrangements produce a more stable density distribution, so orientation must guide the correlation choice.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC07",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 9.6.2, Eq. 9.30 to 9.32; 608 to 610 (printed pages)."
          }
        ]
      },
      {
        "id": "up3-mc08",
        "title": "Find the horizontal characteristic length",
        "topic": "Free convection",
        "prompt": "A horizontal square plate has side length $0.60\\,\\mathrm m$. A correlation uses $L_c=A_s/P$. What is $L_c$?",
        "options": [
          {
            "id": "a",
            "label": "$0{,}60\\,\\mathrm m$",
            "feedback": "The side length is not the area-to-perimeter ratio."
          },
          {
            "id": "b",
            "label": "$0{,}36\\,\\mathrm m$",
            "feedback": "The area has units of square metres. Divide it by perimeter."
          },
          {
            "id": "c",
            "label": "$2{,}40\\,\\mathrm m$",
            "feedback": "That number is the perimeter."
          },
          {
            "id": "d",
            "label": "$0{,}15\\,\\mathrm m$",
            "feedback": "Correct. Divide one-face area by its perimeter."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "One face has area $A_s=0.60^2=0.36\\,\\mathrm{m^2}$ and perimeter $P=4(0.60)=2.40\\,\\mathrm m$. Therefore $L_c=0.15\\,\\mathrm m$. Do not replace this definition with the side length; doing so changes Rayleigh and Nusselt.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC08",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 9.6.2, Eq. 9.29; 609 to 610 (printed pages)."
          }
        ]
      },
      {
        "id": "up3-mc09",
        "title": "Use the cylinder diameter",
        "topic": "Free convection",
        "prompt": "A long horizontal pipe has outside diameter $D$ and length $\\ell$. If $\\overline{Nu}_D$ is known, which expression gives free-convection heat loss from its curved surface? Ignore both ends.",
        "options": [
          {
            "id": "a",
            "label": "$q=\\dfrac{k\\overline{Nu}_D}{D}(\\pi D\\ell)(T_s-T_\\infty)$",
            "feedback": "Correct. Diameter sets the coefficient and length contributes to area."
          },
          {
            "id": "b",
            "label": "$q=\\dfrac{k\\overline{Nu}_D}{\\ell}(\\pi D\\ell)(T_s-T_\\infty)$",
            "feedback": "The Nusselt number is based on diameter, not pipe length."
          },
          {
            "id": "c",
            "label": "$q=k\\overline{Nu}_D\\pi D^2(T_s-T_\\infty)$",
            "feedback": "Use the curved area and include the diameter in the coefficient."
          },
          {
            "id": "d",
            "label": "$q=\\overline{Nu}_D\\pi D\\ell(T_s-T_\\infty)$",
            "feedback": "Nusselt is dimensionless; convert it to a heat-transfer coefficient first."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "The correlation uses diameter, so $\\overline h=k\\overline{Nu}_D/D$. The active area is $A_s=\\pi D\\ell$. Multiply these by the temperature difference. Pipe length sets area, but it does not replace diameter in Nusselt. The units reduce to watts.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC09",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 9.6.3, Eq. 9.33 and 9.34; 613 to 614 (printed pages)."
          }
        ]
      },
      {
        "id": "up3-mc10",
        "title": "Read the conduction limit",
        "topic": "Free convection",
        "prompt": "A sphere correlation has the form $\\overline{Nu}_D=2+f(Ra_D,Pr)$, with $f\\to0$ as $Ra_D\\to0$. What does the term 2 represent?",
        "options": [
          {
            "id": "a",
            "label": "No heat transfers when the fluid is still.",
            "feedback": "A still fluid can still conduct heat."
          },
          {
            "id": "b",
            "label": "Heat conduction through the fluid surrounding the sphere.",
            "feedback": "Correct. The term preserves heat conduction when buoyancy becomes weak."
          },
          {
            "id": "c",
            "label": "The transition from laminar to turbulent flow.",
            "feedback": "The term is a low-Rayleigh limit, not a transition threshold."
          },
          {
            "id": "d",
            "label": "Radiation from the sphere surface.",
            "feedback": "This term belongs to conduction in the fluid."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "Even when buoyant motion vanishes, the fluid can conduct heat. An isolated sphere in an infinite medium has a conduction limit $\\overline{Nu}_D=2$. The coefficient therefore need not vanish with fluid velocity. The limit depends on this geometry and its surrounding-medium assumptions.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC10",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 9.6.4, Eq. 9.35; 617 (printed pages)."
          }
        ]
      },
      {
        "id": "up3-mc11",
        "title": "Read the velocity profile",
        "topic": "Free convection",
        "prompt": "Which velocity profile fits a laminar boundary layer beside a hot vertical plate in still air?",
        "options": [
          {
            "id": "a",
            "label": "Maximum velocity at the wall, then zero outside the layer.",
            "feedback": "No slip makes velocity zero at the stationary wall."
          },
          {
            "id": "b",
            "label": "The same velocity at every distance from the wall.",
            "feedback": "Both the wall and far-field conditions prevent a uniform moving profile."
          },
          {
            "id": "c",
            "label": "Zero at the wall, a maximum inside the layer, then nearly zero far away.",
            "feedback": "Correct. Buoyancy drives an internal peak between two zero-velocity limits."
          },
          {
            "id": "d",
            "label": "Zero everywhere because there is no fan.",
            "feedback": "A fan is unnecessary when buoyancy drives the flow."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "The no-slip condition makes velocity zero at the stationary wall. Buoyancy accelerates nearby air, while air far from the plate remains still. The velocity therefore peaks inside the boundary layer. Forced flow can have a nonzero free-stream velocity, but this case does not.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC11",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 9.1, 9.3 and 9.4; 594 to 603 (printed pages)."
          }
        ]
      },
      {
        "id": "up3-mc12",
        "title": "Check a correlation range",
        "topic": "Free convection",
        "prompt": "A vertical-plate calculation gives $Ra_L=2\\times10^{10}$. You have the laminar relation $\\overline{Nu}_L=0.68+0.670Ra_L^{1/4}/[1+(0.492/Pr)^{9/16}]^{4/9}$ for $Ra_L\\lesssim10^9$, plus the all-range Churchill and Chu relation. What should you do?",
        "options": [
          {
            "id": "a",
            "label": "Keep the laminar relation because the plate is stationary.",
            "feedback": "A stationary surface does not imply laminar buoyant flow."
          },
          {
            "id": "b",
            "label": "Replace Rayleigh with Reynolds despite having no velocity data.",
            "feedback": "Changing dimensionless groups does not supply the missing physics."
          },
          {
            "id": "c",
            "label": "Limit Rayleigh to exactly one billion.",
            "feedback": "Clipping Rayleigh hides a model-range violation."
          },
          {
            "id": "d",
            "label": "Use the all-range relation and check the uniform-surface-temperature assumption.",
            "feedback": "Correct. Use a valid range and keep checking the remaining assumptions."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "The calculated $2\\times10^{10}$ exceeds the stated laminar limit. A stationary plate can still produce turbulent free convection. Use the wider-range relation, then check geometry, surface temperature, and property assumptions. Changing the dimensionless input to fit a range does not fix the model.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC12",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 9.5 and 9.6.1, Eq. 9.23, 9.26 and 9.27; 603 to 605 (printed pages)."
          }
        ]
      },
      {
        "id": "up3-mc13",
        "title": "Define the surface superheat",
        "topic": "Boiling",
        "prompt": "At 1 atm, water has saturation temperature $100\\,^{\\circ}\\mathrm C$. The heater surface is at $112\\,^{\\circ}\\mathrm C$, while water far away is at $90\\,^{\\circ}\\mathrm C$. What is the boiling-curve surface superheat $\\Delta T_e$?",
        "options": [
          {
            "id": "a",
            "label": "$12\\,\\mathrm K$",
            "feedback": "Correct. Superheat uses saturation temperature at the working pressure."
          },
          {
            "id": "b",
            "label": "$22\\,\\mathrm K$",
            "feedback": "That value is the surface-to-bulk difference."
          },
          {
            "id": "c",
            "label": "$10\\,\\mathrm K$",
            "feedback": "That value is the bulk subcooling, not the surface superheat."
          },
          {
            "id": "d",
            "label": "$112\\,\\mathrm K$",
            "feedback": "Use a temperature difference, not the surface temperature itself."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "Use $\\Delta T_e=T_s-T_{sat}=112-100=12\\,\\mathrm K$. The surface-to-bulk difference is $22\\,\\mathrm K$, which is a different quantity. Bulk water is subcooled, so these three temperatures alone do not justify a saturated-pool-boiling heat-flux calculation.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC13",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.1 to 10.3; 654 to 660 (printed pages)."
          }
        ]
      },
      {
        "id": "up3-mc14",
        "title": "Use the Rohsenow cubic relation",
        "topic": "Boiling",
        "prompt": "For saturated nucleate boiling with fixed properties and surface condition, Rohsenow gives $q_s^{\\prime\\prime}\\propto(\\Delta T_e)^3$. How must superheat change to make heat flux eight times larger?",
        "options": [
          {
            "id": "a",
            "label": "Increase eightfold.",
            "feedback": "Eightfold superheat would produce a 512-fold flux in this model."
          },
          {
            "id": "b",
            "label": "Double.",
            "feedback": "Correct. Take the cube root of the flux ratio."
          },
          {
            "id": "c",
            "label": "Increase fourfold.",
            "feedback": "Fourfold superheat would give 64-fold flux."
          },
          {
            "id": "d",
            "label": "Halve.",
            "feedback": "Halving superheat reduces the predicted flux."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "Compare cases: $q_2^{\\prime\\prime}/q_1^{\\prime\\prime}=(\\Delta T_{e,2}/\\Delta T_{e,1})^3$. The superheat ratio is $8^{1/3}=2$. Check that the final flux remains in nucleate boiling; the cubic law cannot extend through transition and film boiling.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC14",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.4.1, Eq. 10.5; 660 to 662 (printed pages)."
          }
        ]
      },
      {
        "id": "up3-mc15",
        "title": "Recognize the critical heat-flux limit",
        "topic": "Boiling",
        "prompt": "An electric heater operates in saturated nucleate boiling. What main risk appears when imposed heat flux exceeds the critical heat flux?",
        "options": [
          {
            "id": "a",
            "label": "The surface temperature must fall because more bubbles form.",
            "feedback": "Beyond the peak, more vapour can reduce liquid contact."
          },
          {
            "id": "b",
            "label": "The liquid temperature must fall below saturation.",
            "feedback": "Critical heat flux concerns surface boiling behaviour, not compulsory bulk cooling."
          },
          {
            "id": "c",
            "label": "The surface can become much hotter as liquid contact decreases and a vapour layer forms.",
            "feedback": "Correct. Reduced wetting can cause a sharp temperature rise."
          },
          {
            "id": "d",
            "label": "The heat-transfer coefficient must stay constant.",
            "feedback": "The mechanism changes, so a constant coefficient is not justified."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "Critical heat flux marks the peak of the nucleate-boiling branch. Vapour coverage can reduce liquid contact. Under imposed heat flux, the surface may move to a much hotter state and suffer damage. More power does not guarantee a higher coefficient. A temperature-controlled transition branch need not remain stable under power control.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC15",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.3 and 10.4.2; 656 to 660; 662 to 663 (printed pages)."
          }
        ]
      },
      {
        "id": "up3-mc16",
        "title": "Change the surface-fluid coefficient",
        "topic": "Boiling",
        "prompt": "Two clean surfaces boil the same saturated liquid at equal superheat. The second has half the first surface value of $C_{s,f}$. If both remain in nucleate boiling, what heat-flux ratio does Rohsenow predict?",
        "options": [
          {
            "id": "a",
            "label": "$1/8$",
            "feedback": "The coefficient is in the denominator, so the direction is reversed."
          },
          {
            "id": "b",
            "label": "$1/2$",
            "feedback": "The dependence is inverse cubic, not linear."
          },
          {
            "id": "c",
            "label": "$2$",
            "feedback": "Account for the cube as well as the reciprocal."
          },
          {
            "id": "d",
            "label": "$8$",
            "feedback": "Correct. Halving the coefficient increases the model flux eightfold."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "The coefficient $C_{s,f}$ sits inside a cubed denominator. Thus $q_s^{\\prime\\prime}\\propto C_{s,f}^{-3}$, and the ratio is $(1/2)^{-3}=8$. The coefficient belongs to a specific material, fluid, and surface condition. Keep checking the boiling-regime limit.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC16",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.4.1, Eq. 10.5 and Table 10.1; 661 to 662 (printed pages)."
          }
        ]
      },
      {
        "id": "up3-mc17",
        "title": "Choose saturated boiling properties",
        "topic": "Boiling",
        "prompt": "For the Rohsenow relation in saturated nucleate boiling, where should we evaluate fluid properties?",
        "options": [
          {
            "id": "a",
            "label": "At saturation temperature for the working pressure, using liquid properties except for vapour density.",
            "feedback": "Correct. Use the relevant saturated phase for each property."
          },
          {
            "id": "b",
            "label": "All at the heater surface temperature.",
            "feedback": "The surface may be superheated; the correlation specifies saturation properties."
          },
          {
            "id": "c",
            "label": "All at the mean of surface and room-air temperatures.",
            "feedback": "The single-phase film-temperature rule does not apply here."
          },
          {
            "id": "d",
            "label": "All at the fluid critical temperature.",
            "feedback": "Critical temperature is unrelated to this operating state."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "Rohsenow uses saturation conditions. Viscosity, specific heat, and Prandtl number belong to the saturated liquid; vapour density belongs to saturated vapour. Latent heat and surface tension use the same saturation state. The film-temperature rule for single-phase free convection is a different rule.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC17",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.4.1, Eq. 10.5; 661 to 662 (printed pages)."
          }
        ]
      },
      {
        "id": "up3-mc18",
        "title": "Convert power to evaporation rate",
        "topic": "Boiling",
        "prompt": "A heater transfers a net $2.0\\,\\mathrm{kW}$ to saturated water. All the heat evaporates water, with $h_{fg}=2257\\,\\mathrm{kJ/kg}$. What is the evaporation rate?",
        "options": [
          {
            "id": "a",
            "label": "$0{,}886\\,\\mathrm{kg/s}$",
            "feedback": "Check kilograms versus grams; this value is one thousand times too large."
          },
          {
            "id": "b",
            "label": "$0{,}886\\,\\mathrm{g/s}$",
            "feedback": "Correct. The energy balance gives 0.886 grams per second."
          },
          {
            "id": "c",
            "label": "$1{,}129\\,\\mathrm{g/s}$",
            "feedback": "Divide heat rate by latent heat, not the reverse."
          },
          {
            "id": "d",
            "label": "$4{,}514\\,\\mathrm{g/s}$",
            "feedback": "Multiply neither heat rate nor latent heat to obtain mass flow."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "The energy balance gives $\\dot m=q/h_{fg}=2.0/2257=8.86\\times10^{-4}\\,\\mathrm{kg/s}=0.886\\,\\mathrm{g/s}$. Since kW means kJ/s, the units already match. No sensible-heating term appears because the liquid is saturated. Use net heat into the water when losses exist.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC18",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.1 and 10.3; 654 to 660 (printed pages)."
          }
        ]
      },
      {
        "id": "up3-mc19",
        "title": "Predict dryout inside a pipe",
        "topic": "Boiling",
        "prompt": "In annular flow boiling, a vapour core is surrounded by a liquid film at the pipe wall. What may happen when that film evaporates completely?",
        "options": [
          {
            "id": "a",
            "label": "The wall automatically becomes fully wet again.",
            "feedback": "No mechanism in the statement guarantees immediate rewetting."
          },
          {
            "id": "b",
            "label": "The wall temperature must stay at saturation.",
            "feedback": "Saturation temperature does not fix wall temperature after dryout."
          },
          {
            "id": "c",
            "label": "The heat-transfer coefficient may fall and wall temperature may rise.",
            "feedback": "Correct. Loss of wetting can reduce the coefficient."
          },
          {
            "id": "d",
            "label": "Two-phase flow immediately stops with no heat transfer.",
            "feedback": "Vapour and droplets can still carry heat."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "The liquid film supports wall heat transfer and evaporation. Once it dries out, vapour and remaining droplets control heat transfer. At fixed heat flux, a lower coefficient means a hotter wall. We call this film dryout. Pool-boiling correlations cannot replace a pipe-flow model without checking the flow pattern.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC19",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.5.2; 670 to 672 (printed pages)."
          }
        ]
      },
      {
        "id": "up3-mc20",
        "title": "Read the stable film-boiling branch",
        "topic": "Boiling",
        "prompt": "After the Leidenfrost point, which description fits stable film boiling?",
        "options": [
          {
            "id": "a",
            "label": "Liquid touches the entire surface with no vapour barrier.",
            "feedback": "A separating vapour film is the defining condition."
          },
          {
            "id": "b",
            "label": "Heat transfer stops because convection is exactly zero.",
            "feedback": "The vapour film resists heat transfer but does not stop it."
          },
          {
            "id": "c",
            "label": "All heat transfers only through bubbles leaving surface cavities.",
            "feedback": "Surface bubble departure describes nucleate boiling."
          },
          {
            "id": "d",
            "label": "A vapour film covers the surface; heat crosses that film, and radiation may matter at high temperature.",
            "feedback": "Correct. Include the vapour-film resistance and, when needed, radiation."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "A stable vapour film separates liquid from most of the heater surface. The film adds resistance compared with the wetted nucleate-boiling branch. Heat still crosses the vapour, and radiation may matter at high surface temperature. The Leidenfrost point relates to the minimum-flux boundary of stable film boiling. Rohsenow does not describe this branch.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC20",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.4.3 and 10.4.4; 663 to 665 (printed pages)."
          }
        ]
      },
      {
        "id": "up3-mc21",
        "title": "Explain condensate-film resistance",
        "topic": "Condensation",
        "prompt": "Pure saturated vapour condenses on a cold plate. Under otherwise comparable conditions, why does film condensation usually have a lower coefficient than dropwise condensation?",
        "options": [
          {
            "id": "a",
            "label": "The liquid film adds thermal resistance between vapour and wall.",
            "feedback": "Correct. Heat must cross the condensate layer."
          },
          {
            "id": "b",
            "label": "Film condensation releases no latent heat.",
            "feedback": "Both condensation modes release latent heat."
          },
          {
            "id": "c",
            "label": "The vapour must be colder than the wall.",
            "feedback": "The wall must be colder than the condensing vapour."
          },
          {
            "id": "d",
            "label": "Liquid density is always lower than vapour density.",
            "feedback": "This claim does not explain the resistance and is false for ordinary liquid-vapour states."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "Heat released by condensation must cross the liquid film before reaching the wall. The film adds conduction resistance. During dropwise condensation, a continuous liquid film does not cover most of the surface. Latent heat matters in both cases.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC21",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.6; 673 to 675."
          }
        ]
      },
      {
        "id": "up3-mc22",
        "title": "Compare local film coefficients",
        "topic": "Condensation",
        "prompt": "For Nusselt laminar condensation on a vertical plate, $h_x\\propto x^{-1/4}$. What is the local-coefficient ratio when the position moves from $x$ to $16x$?",
        "options": [
          {
            "id": "a",
            "label": "$1/16$",
            "feedback": "The position exponent is minus one quarter, not minus one."
          },
          {
            "id": "b",
            "label": "$1/4$",
            "feedback": "Take the fourth root of sixteen before taking the reciprocal."
          },
          {
            "id": "c",
            "label": "$1/2$",
            "feedback": "Correct. The thicker film halves the local coefficient."
          },
          {
            "id": "d",
            "label": "$2$",
            "feedback": "The coefficient decreases as the film thickens downstream."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "The ratio is $h_{16x}/h_x=16^{-1/4}=1/2$. Condensate accumulates as it flows down. The thicker film raises conduction resistance and lowers the local coefficient. The relation assumes a laminar film with fixed properties and wall temperature.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC22",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.7, Eq. 10.30; 678."
          }
        ]
      },
      {
        "id": "up3-mc23",
        "title": "Check the film-flow regime",
        "topic": "Condensation",
        "prompt": "At the foot of a plate of width $b=0.50\\,\\mathrm m$, condensate flow is $\\dot m=0.0060\\,\\mathrm{kg/s}$ and liquid viscosity is $\\mu_l=0.00040\\,\\mathrm{Pa\\,s}$. Use $Re_\\delta=4\\dot m/(\\mu_l b)$. A waveless film needs $Re_\\delta\\le30$; fully turbulent flow begins around 1800. Which result fits?",
        "options": [
          {
            "id": "a",
            "label": "$Re_\\delta=30$, exactly at the waveless limit.",
            "feedback": "Include the factor of four in the stated definition."
          },
          {
            "id": "b",
            "label": "$Re_\\delta=120$, a wavy laminar film.",
            "feedback": "Correct. The film is laminar but outside the waveless range."
          },
          {
            "id": "c",
            "label": "$Re_\\delta=1200$, already fully turbulent.",
            "feedback": "Both the arithmetic and the proposed regime are wrong."
          },
          {
            "id": "d",
            "label": "$Re_\\delta=3000$, a waveless laminar film.",
            "feedback": "The stated value and regime do not match the calculation or the limits."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "$Re_\\delta=4(0.0060)/(0.00040\\times0.50)=120$. The value exceeds the waveless range but remains below the turbulent range. Choose a correlation that accounts for waves; do not label the film waveless.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC23",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.8, Eq. 10.35 to 10.36; 679."
          }
        ]
      },
      {
        "id": "up3-mc24",
        "title": "Use corrected latent heat consistently",
        "topic": "Condensation",
        "prompt": "Use the textbook model $h_{fg}^{\\prime}=h_{fg}+0.68c_{p,l}(T_{sat}-T_s)$ and $\\dot m=q/h_{fg}^{\\prime}$. Given $q=10.0\\,\\mathrm{kW}$, $h_{fg}=2260\\,\\mathrm{kJ/kg}$, $c_{p,l}=4.20\\,\\mathrm{kJ/(kg\\,K)}$, and $T_{sat}-T_s=20\\,\\mathrm K$, what is the condensate rate?",
        "options": [
          {
            "id": "a",
            "label": "$0{,}00432\\,\\mathrm{kg/s}$",
            "feedback": "Correct. The units of kJ cancel."
          },
          {
            "id": "b",
            "label": "$0{,}0442\\,\\mathrm{kg/s}$",
            "feedback": "Check the decimal place in the mass-flow result."
          },
          {
            "id": "c",
            "label": "$4{,}32\\,\\mathrm{kg/s}$",
            "feedback": "Do not mix joules and kilojoules."
          },
          {
            "id": "d",
            "label": "$0{,}2317\\,\\mathrm{kg/s}$",
            "feedback": "Divide heat rate by energy per mass."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "$h_{fg}^{\\prime}=2260+0.68(4.20)(20)=2317.12\\,\\mathrm{kJ/kg}$. With kW equal to kJ/s, $\\dot m=10/2317.12=0.004316\\,\\mathrm{kg/s}$. The correction accounts for condensate cooling in this film model. Use the same definition in the coefficient and condensate-rate calculation.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC24",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.7 to 10.8, Eq. 10.27 and 10.34; 678 to 679."
          }
        ]
      },
      {
        "id": "up3-mc25",
        "title": "Account for a vertical tube column",
        "topic": "Condensation",
        "prompt": "A column contains 16 identical horizontal tubes. For this question use the continuous-film model $\\bar h_N=\\bar h_1N^{-1/4}$. What is the whole-column mean if the top tube has $\\bar h_1=8000\\,\\mathrm{W/(m^2K)}$?",
        "options": [
          {
            "id": "a",
            "label": "$500\\,\\mathrm{W/(m^2K)}$",
            "feedback": "The model uses the fourth root of tube count, not tube count itself."
          },
          {
            "id": "b",
            "label": "$2000\\,\\mathrm{W/(m^2K)}$",
            "feedback": "The fourth root of sixteen is two, not four."
          },
          {
            "id": "c",
            "label": "$4000\\,\\mathrm{W/(m^2K)}$",
            "feedback": "Correct. Use the exponent stated in this question."
          },
          {
            "id": "d",
            "label": "$16000\\,\\mathrm{W/(m^2K)}$",
            "feedback": "Condensate drainage lowers the mean rather than doubling it."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "$\\bar h_N=8000(16)^{-1/4}=4000\\,\\mathrm{W/(m^2K)}$. The value is a whole-column mean, not the coefficient on the lowest tube. Drainage from upper tubes thickens the film below. The problem explicitly chooses exponent $-1/4$; another empirical model uses $-1/6$.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC25",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.9, Eq. 10.49; 685 to 686."
          }
        ]
      },
      {
        "id": "up3-mc26",
        "title": "Allow for air in a condenser",
        "topic": "Condensation",
        "prompt": "A condenser that held pure vapour begins to admit some air. For comparable vapour and wall temperatures, how do noncondensable gases affect heat transfer?",
        "options": [
          {
            "id": "a",
            "label": "They always raise heat transfer because total pressure rises.",
            "feedback": "A pressure increase alone does not remove the gas-layer resistance."
          },
          {
            "id": "b",
            "label": "They have no effect because air does not condense.",
            "feedback": "A gas can impede vapour transport without condensing itself."
          },
          {
            "id": "c",
            "label": "They remove the latent heat of the vapour.",
            "feedback": "The vapour still has latent heat."
          },
          {
            "id": "d",
            "label": "They usually reduce heat transfer by adding resistance near the interface.",
            "feedback": "Correct. Mass-transfer resistance can lower condensation heat transfer."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "Noncondensable gas can accumulate near the interface. Vapour must pass through that gas mixture to condense. The added resistance makes a pure-vapour model tend to overpredict performance. Quantifying the reduction needs mixture and flow data, not temperature alone.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC26",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.7 and 10.9; 675 to 676, 686."
          }
        ]
      },
      {
        "id": "up3-mc27",
        "title": "Distinguish inside and outside tube condensation",
        "topic": "Condensation",
        "prompt": "At low vapour velocity, liquid collects at the bottom of a horizontal tube. Why does an inside-tube condensation model use a lower coefficient constant than an outside-tube model?",
        "options": [
          {
            "id": "a",
            "label": "The flooded lower part transfers heat less effectively than a thin-film region.",
            "feedback": "Correct. Pooling changes the film geometry and resistance."
          },
          {
            "id": "b",
            "label": "Tube length no longer affects surface area.",
            "feedback": "Length still determines heat-transfer area."
          },
          {
            "id": "c",
            "label": "Latent heat is negative inside a tube.",
            "feedback": "The location does not reverse the sign of latent heat."
          },
          {
            "id": "d",
            "label": "All internal flow is automatically turbulent.",
            "feedback": "Internal flow may be laminar or turbulent."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "Condensate pooling thickens the thermal resistance near the bottom. For the stated low-velocity limit, the textbook uses $C=0.555$ inside a tube and $0.729$ outside. The constants belong to different geometries and assumptions, so we cannot exchange them.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC27",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.10, Eq. 10.50; 689."
          }
        ]
      },
      {
        "id": "up3-mc28",
        "title": "Choose a long-term condenser model",
        "topic": "Condensation",
        "prompt": "A new coating can promote dropwise condensation, but its resistance to fouling and ageing is unknown. Which assumption best supports a long-term capacity estimate?",
        "options": [
          {
            "id": "a",
            "label": "Assume dropwise condensation lasts for the full equipment life.",
            "feedback": "The data do not establish a permanent coating benefit."
          },
          {
            "id": "b",
            "label": "Use film condensation as the baseline, then assess coating gains separately.",
            "feedback": "Correct. Separate demonstrated performance from an unverified long-term benefit."
          },
          {
            "id": "c",
            "label": "Remove every resistance except condensation resistance.",
            "feedback": "Wall and coolant-side resistances still matter."
          },
          {
            "id": "d",
            "label": "Use an infinite coefficient because drops fall away.",
            "feedback": "Drop removal does not create an infinite coefficient."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "Dropwise condensation can yield high coefficients, but a coating may lose that benefit over time. A film-condensation baseline is a more cautious estimate when coating durability is unproven. If tests confirm an improvement, include it along with its operating limits and the other thermal resistances.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC28",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.6 and 10.11; 674 to 675, 690."
          }
        ]
      },
      {
        "id": "up3-mc29",
        "title": "Find the smaller heat-capacity rate",
        "topic": "Heat exchangers",
        "prompt": "The hot stream has $\\dot m_h=0.60\\,\\mathrm{kg/s}$ and $c_{p,h}=2000\\,\\mathrm{J/(kg\\,K)}$. The cold stream has $\\dot m_c=0.40\\,\\mathrm{kg/s}$ and $c_{p,c}=4200\\,\\mathrm{J/(kg\\,K)}$. What is $C_{min}$?",
        "options": [
          {
            "id": "a",
            "label": "$0.40\\,\\mathrm{kg/s}$, on the cold side.",
            "feedback": "Mass flow alone is not heat-capacity rate."
          },
          {
            "id": "b",
            "label": "$1200\\,\\mathrm{W/K}$, on the hot side.",
            "feedback": "Correct. Compare the products of mass flow and specific heat."
          },
          {
            "id": "c",
            "label": "$1680\\,\\mathrm{W/K}$, on the cold side.",
            "feedback": "That value belongs to the cold side, but it is larger."
          },
          {
            "id": "d",
            "label": "$2880\\,\\mathrm{W/K}$, the sum of both.",
            "feedback": "The definition asks for the smaller stream value, not their sum."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "Use $C=\\dot m c_p$. We get $C_h=1200\\,\\mathrm{W/K}$ and $C_c=1680\\,\\mathrm{W/K}$. The hot side has the smaller heat-capacity rate even though its mass flow is larger.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC29",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 11.4.1; 722 to 723."
          }
        ]
      },
      {
        "id": "up3-mc30",
        "title": "Find the maximum heat rate",
        "topic": "Heat exchangers",
        "prompt": "A single-phase heat exchanger has $C_{min}=1200\\,\\mathrm{W/K}$, hot inlet temperature $100^\\circ\\mathrm C$, and cold inlet temperature $20^\\circ\\mathrm C$. What is $q_{max}$ in the effectiveness definition?",
        "options": [
          {
            "id": "a",
            "label": "$24\\,\\mathrm{kW}$",
            "feedback": "Use the inlet temperature difference, not one inlet temperature."
          },
          {
            "id": "b",
            "label": "$80\\,\\mathrm{kW}$",
            "feedback": "Include the heat-capacity rate as well as the temperature difference."
          },
          {
            "id": "c",
            "label": "$96\\,\\mathrm{kW}$",
            "feedback": "Correct. The unit product is watts."
          },
          {
            "id": "d",
            "label": "$120\\,\\mathrm{kW}$",
            "feedback": "Subtract the cold inlet temperature first."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "$q_{max}=C_{min}(T_{h,i}-T_{c,i})=1200(100-20)=96000\\,\\mathrm W=96\\,\\mathrm{kW}$. The inlet temperatures and smaller heat-capacity rate set this theoretical bound. Actual transfer is $q=\\varepsilon q_{max}$ and cannot exceed it.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC30",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 11.4.1, Eq. 11.19; 722 to 723."
          }
        ]
      },
      {
        "id": "up3-mc31",
        "title": "Handle equal terminal differences",
        "topic": "Heat exchangers",
        "prompt": "An exchanger has $\\Delta T_1=\\Delta T_2=40\\,\\mathrm K$. What is the log-mean temperature difference $\\Delta T_{lm}$?",
        "options": [
          {
            "id": "a",
            "label": "$0\\,\\mathrm K$",
            "feedback": "An indeterminate algebraic form does not mean zero driving difference."
          },
          {
            "id": "b",
            "label": "$20\\,\\mathrm K$",
            "feedback": "The mean of a constant difference is not half that difference."
          },
          {
            "id": "c",
            "label": "$80\\,\\mathrm K$",
            "feedback": "The two endpoint values are not added."
          },
          {
            "id": "d",
            "label": "$40\\,\\mathrm K$",
            "feedback": "Correct. Use the equal-difference limit."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "Direct substitution gives the indeterminate form $0/0$. Taking the limit as $\\Delta T_2\\to\\Delta T_1$ gives $\\Delta T_{lm}=40\\,\\mathrm K$. A constant temperature difference has the same value as its mean.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC31",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 11.3.3; 715 to 717."
          }
        ]
      },
      {
        "id": "up3-mc32",
        "title": "Pair counterflow terminal temperatures",
        "topic": "Heat exchangers",
        "prompt": "A counterflow exchanger has $T_{h,i}=100$, $T_{h,o}=70$, $T_{c,i}=20$, and $T_{c,o}=60$, all in $^\\circ\\mathrm C$. Which terminal differences and LMTD are correct?",
        "options": [
          {
            "id": "a",
            "label": "$40$ and $50\\,\\mathrm K$; LMTD $44.81\\,\\mathrm K$.",
            "feedback": "Correct. Pair temperatures at the same physical end."
          },
          {
            "id": "b",
            "label": "$80$ and $10\\,\\mathrm K$; LMTD $33.66\\,\\mathrm K$.",
            "feedback": "Those endpoint pairings describe parallel flow."
          },
          {
            "id": "c",
            "label": "$30$ and $40\\,\\mathrm K$; LMTD $34.76\\,\\mathrm K$.",
            "feedback": "A temperature change within one stream is not a local driving difference."
          },
          {
            "id": "d",
            "label": "$100$ and $70\\,\\mathrm K$; LMTD $84.11\\,\\mathrm K$.",
            "feedback": "Both streams contribute to each terminal difference."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "The hot inlet shares an end with the cold outlet: $\\Delta T_1=100-60=40\\,\\mathrm K$. At the other end, $\\Delta T_2=70-20=50\\,\\mathrm K$. Thus $\\Delta T_{lm}=(40-50)/\\ln(40/50)=44.81\\,\\mathrm K$.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC32",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 11.3.2; 714 to 715."
          }
        ]
      },
      {
        "id": "up3-mc33",
        "title": "Use the phase-change limit",
        "topic": "Heat exchangers",
        "prompt": "One side contains saturated vapour condensing at fixed temperature; the other carries single-phase water. For $C_r\\to0$, use $\\varepsilon=1-e^{-NTU}$. What is effectiveness at $NTU=2$?",
        "options": [
          {
            "id": "a",
            "label": "$0{,}500$",
            "feedback": "Use the exponential phase-change relation given."
          },
          {
            "id": "b",
            "label": "$0{,}667$",
            "feedback": "The ratio NTU/(1+NTU) applies to equal-capacity counterflow."
          },
          {
            "id": "c",
            "label": "$0{,}865$",
            "feedback": "Correct. The value is below one."
          },
          {
            "id": "d",
            "label": "$1{,}135$",
            "feedback": "Effectiveness cannot exceed one in this model."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "$\\varepsilon=1-e^{-2}=0.8647$. The phase-changing side has a very large effective heat-capacity rate because it transfers heat with almost no temperature change. The water side sets $C_{min}$. The approximation does not mean the material specific heat is literally infinite.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC33",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 11.3.3 and 11.4.2; 715 to 717, 725."
          }
        ]
      },
      {
        "id": "up3-mc34",
        "title": "Add fouling resistance",
        "topic": "Heat exchangers",
        "prompt": "A clean exchanger has $U_{bersih}=800\\,\\mathrm{W/(m^2K)}$. Fouling adds $R_f^{\\prime\\prime}=0.00050\\,\\mathrm{m^2K/W}$ on the same area basis. What is the new overall coefficient?",
        "options": [
          {
            "id": "a",
            "label": "$1300\\,\\mathrm{W/(m^2K)}$",
            "feedback": "Fouling adds resistance, so it cannot raise the coefficient here."
          },
          {
            "id": "b",
            "label": "$571{,}4\\,\\mathrm{W/(m^2K)}$",
            "feedback": "Correct. Add inverse coefficients and fouling resistance."
          },
          {
            "id": "c",
            "label": "$799{,}9995\\,\\mathrm{W/(m^2K)}$",
            "feedback": "The coefficient and area-specific resistance have different units."
          },
          {
            "id": "d",
            "label": "$400\\,\\mathrm{W/(m^2K)}$",
            "feedback": "Use the actual added resistance, not an assumed halving."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "Add resistances: $1/U_{kotor}=1/800+0.00050=0.00175\\,\\mathrm{m^2K/W}$. Therefore $U_{kotor}=571.4\\,\\mathrm{W/(m^2K)}$. The source uses the subscripts bersih for clean and kotor for fouled. Adding resistance lowers the coefficient.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC34",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 11.2; 708 to 711."
          }
        ]
      },
      {
        "id": "up3-mc35",
        "title": "Match coefficient and reference area",
        "topic": "Heat exchangers",
        "prompt": "A tube has different inside and outside areas, $A_i$ and $A_o$. If $U_i$ uses inside area and $U_o$ uses outside area, which relation holds?",
        "options": [
          {
            "id": "a",
            "label": "$U_i=U_o$ untuk semua ketebalan.",
            "feedback": "The numerical coefficients differ when the reference areas differ."
          },
          {
            "id": "b",
            "label": "$U_i/A_i=U_o/A_o$.",
            "feedback": "Conductance is a coefficient-area product, not a quotient."
          },
          {
            "id": "c",
            "label": "$U_iA_o=U_oA_i$.",
            "feedback": "Match inside coefficient with inside area."
          },
          {
            "id": "d",
            "label": "$U_iA_i=U_oA_o$.",
            "feedback": "Correct. Both products represent the same total conductance."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "Total conductance is independent of the reference area: $U_iA_i=U_oA_o=1/R_{total}$. The numerical value of $U$ changes with the area basis. Pair every coefficient with the area used to define it.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC35",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 11.2, Eq. 11.1; 708 to 710."
          }
        ]
      },
      {
        "id": "up3-mc36",
        "title": "Check crossed outlet temperatures",
        "topic": "Heat exchangers",
        "prompt": "A counterflow exchanger has $C_h=1500\\,\\mathrm{W/K}$, $C_c=1000\\,\\mathrm{W/K}$, $T_{h,i}=100$, $T_{h,o}=60$, $T_{c,i}=20$, and $T_{c,o}=80$, in $^\\circ\\mathrm C$. Are these temperatures thermally possible?",
        "options": [
          {
            "id": "a",
            "label": "Yes. Both balances give 60 kW, and both terminal differences stay positive.",
            "feedback": "Correct. Energy balances and local driving differences both agree."
          },
          {
            "id": "b",
            "label": "No. The cold outlet must always be cooler than the hot outlet.",
            "feedback": "Counterflow outlets lie at different ends, so their temperatures may cross."
          },
          {
            "id": "c",
            "label": "Yes, but only with heat flowing from cold to hot.",
            "feedback": "Both local temperature differences preserve hot-to-cold transfer."
          },
          {
            "id": "d",
            "label": "No. The effectiveness exceeds one.",
            "feedback": "The effectiveness is 0.75, below one."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "The hot side releases $1500(100-60)=60\\,\\mathrm{kW}$, matching the cold-side gain $1000(80-20)=60\\,\\mathrm{kW}$. Terminal differences are $100-80=20\\,\\mathrm K$ and $60-20=40\\,\\mathrm K$. Effectiveness is $60/80=0.75$. The outlets lie at different physical ends.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC36",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 11.3.2 and 11.4.1; 714 to 715, 722 to 723."
          }
        ]
      },
      {
        "id": "up3-mc37",
        "title": "Choose the direct analysis method",
        "topic": "Heat exchangers",
        "prompt": "Area, overall coefficient, inlet temperatures, mass flows, and specific heats are known. Both outlet temperatures are unknown. Which method most directly finds heat rate for two single-phase streams?",
        "options": [
          {
            "id": "a",
            "label": "LMTD without solving outlet temperatures or iterating.",
            "feedback": "The terminal differences are not yet known."
          },
          {
            "id": "b",
            "label": "The effectiveness-NTU method with the relation for the flow arrangement.",
            "feedback": "Correct. These inputs directly determine NTU and the capacity ratio."
          },
          {
            "id": "c",
            "label": "Newton cooling using the inlet-temperature difference as the exact mean.",
            "feedback": "The inlet difference is not the mean along the whole exchanger."
          },
          {
            "id": "d",
            "label": "The arithmetic mean of the two inlet temperatures.",
            "feedback": "An inlet-temperature average does not give the driving difference."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "Area and coefficient give $UA$; stream data give $C_{min}$ and $C_r$. From $NTU=UA/C_{min}$, find effectiveness, heat rate, and outlet temperatures. LMTD can also work with additional equations, but unknown outlets usually require iteration.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC37",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 11.4 to 11.5; 722 to 739."
          }
        ]
      },
      {
        "id": "up3-mc38",
        "title": "Use equal heat-capacity rates",
        "topic": "Heat exchangers",
        "prompt": "A counterflow exchanger has equal heat-capacity rates, $C_r=1$. Use the limit $\\varepsilon=NTU/(1+NTU)$. What is effectiveness for $NTU=2$?",
        "options": [
          {
            "id": "a",
            "label": "$1/3$",
            "feedback": "The numerator is NTU, which equals two."
          },
          {
            "id": "b",
            "label": "$1/2$",
            "feedback": "Use the stated limiting relation."
          },
          {
            "id": "c",
            "label": "$2/3$",
            "feedback": "Correct. The limit removes the indeterminate form."
          },
          {
            "id": "d",
            "label": "$1$",
            "feedback": "Finite NTU does not give perfect effectiveness here."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "$\\varepsilon=2/(1+2)=2/3\\approx0.667$. Directly inserting $C_r=1$ into the general counterflow formula produces $0/0$, so use the limiting relation. Equal heat-capacity rates also give equal-magnitude temperature changes.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC38",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 11.4.2, Table 11.3; 724 to 725."
          }
        ]
      },
      {
        "id": "up3-mc39",
        "title": "Include the LMTD correction factor",
        "topic": "Heat exchangers",
        "prompt": "A multipass exchanger must transfer $100\\,\\mathrm{kW}$. Given $U=500\\,\\mathrm{W/(m^2K)}$, reference counterflow LMTD $25\\,\\mathrm K$, and $F=0.80$, use $q=UA F\\Delta T_{lm}$. What area is needed?",
        "options": [
          {
            "id": "a",
            "label": "$6{,}4\\,\\mathrm{m^2}$",
            "feedback": "A correction below one requires more area, not less."
          },
          {
            "id": "b",
            "label": "$8{,}0\\,\\mathrm{m^2}$",
            "feedback": "That area omits the correction factor."
          },
          {
            "id": "c",
            "label": "$12{,}5\\,\\mathrm{m^2}$",
            "feedback": "Check the full denominator, including F."
          },
          {
            "id": "d",
            "label": "$10{,}0\\,\\mathrm{m^2}$",
            "feedback": "Correct. Include F and convert kilowatts to watts."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "$A=100000/(500\\times0.80\\times25)=10.0\\,\\mathrm{m^2}$. Ignoring $F$ would give only $8\\,\\mathrm{m^2}$. The correction factor must fit the arrangement and temperatures; this question supplies it directly.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC39",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 11.3, Eq. 11.16 to 11.17; 717 to 718."
          }
        ]
      },
      {
        "id": "up3-mc40",
        "title": "Find the parallel-flow limit",
        "topic": "Heat exchangers",
        "prompt": "For parallel flow, $\\varepsilon=[1-e^{-NTU(1+C_r)}]/(1+C_r)$. If $C_r=0.50$ and area increases until $NTU\\to\\infty$, what is the effectiveness limit?",
        "options": [
          {
            "id": "a",
            "label": "$2/3$",
            "feedback": "Correct. The denominator remains 1+Cr as the exponential vanishes."
          },
          {
            "id": "b",
            "label": "$1/2$",
            "feedback": "Keep the one in the denominator."
          },
          {
            "id": "c",
            "label": "$1$",
            "feedback": "This arrangement has a limit below one at the given capacity ratio."
          },
          {
            "id": "d",
            "label": "$3/2$",
            "feedback": "Effectiveness cannot exceed one."
          }
        ],
        "hint": "Check the physical state, quantity definitions, and the stated formula range.",
        "explanation": "The exponential term tends to zero, so $\\varepsilon_{max}=1/(1+0.50)=2/3$. The two parallel streams approach a common temperature. Extra area cannot remove the limit imposed by this flow arrangement.",
        "sources": [
          {
            "label": "Original Perpan UP3 mock · MC40",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 11.4.2, Table 11.3; 724 to 725."
          }
        ]
      }
    ]
  },
  "up3-essay-a": {
    "title": "UP3 · Essays A",
    "term": "UP-3",
    "aliases": [
      "UP3",
      "UP 3"
    ],
    "description": "Free convection and heat-exchanger sizing. All questions come from the existing Perpan mock.",
    "instructions": [
      "Prepare paper and a calculator. You can keep the formula sheet open.",
      "Practice time is 60 minutes. It follows the original mock and is not a claim about official UP3 duration.",
      "Attempt every question. Solutions open after you finish the session.",
      "Allow about 30 minutes per essay. Explain the model, steps, units, and result limits. Use the rubric for self-assessment."
    ],
    "formulaSheet": up3FormulaSheetEn,
    "sources": [
      {
        "label": "UP1 essays 2025/2026",
        "note": "Exam-format reference used by the original mock; mock questions remain original practice exercises."
      },
      {
        "label": "UP2 essays 2025/2026",
        "note": "Exam-format reference used by the original mock; mock questions remain original practice exercises."
      },
      {
        "label": "UP3 essays 2025/2026",
        "note": "Exam-format reference used by the original mock; mock questions remain original practice exercises."
      },
      {
        "label": "UP2 multiple choice 2025/2026",
        "note": "Exam-format reference used by the original mock; mock questions remain original practice exercises."
      },
      {
        "label": "MC3 year 2022, question-format reference",
        "note": "Exam-format reference used by the original mock; mock questions remain original practice exercises."
      }
    ],
    "questions": [
      {
        "id": "up3-es01",
        "title": "Vertical plate and the laminar limit",
        "topic": "Free convection",
        "prompt": "One face of a vertical plate, $0.40\\,\\mathrm m$ high and $0.30\\,\\mathrm m$ wide, stays at a uniform $60\\,^{\\circ}\\mathrm C$. Still surrounding air is at $20\\,^{\\circ}\\mathrm C$. Insulation covers the rear face and every edge. Ignore radiation and use the supplied fixed air properties. Use the laminar Churchill and Chu relation for the initial plate. When the height becomes $0.80\\,\\mathrm m$, check the regime again and use the all-range relation if needed. All values are synthetic practice data.\n\n### Given data\n\n- $L$ = 0.40 m. Initial plate height.\n- $W$ = 0.30 m. Plate width.\n- $T_s$ = 60 °C. Exposed-face temperature.\n- $T_\\infty$ = 20 °C. Far-field air temperature.\n- $k$ = 0.0273 W/(m K). Air conductivity at film temperature.\n- $\\nu$ = 1.70 × 10⁻⁵ m²/s. Kinematic viscosity.\n- $\\alpha$ = 2.40 × 10⁻⁵ m²/s. Thermal diffusivity.\n- $\\beta$ = 1/313.15 K⁻¹. Ideal-gas volumetric expansion coefficient.\n- $g$ = 9.81 m/s². Gravitational acceleration.\n\n### Tasks\n\n**a.** Find film temperature, $Pr$, and $Ra_L$. Decide whether the laminar relation applies. (20 points)\n\n**b.** Find $\\overline{Nu}_L$, $\\overline h$, and heat transfer from the initial plate. (35 points)\n\n**c.** Increase height to $0.80\\,\\mathrm m$ at fixed width and temperatures. Recalculate Rayleigh and heat transfer with a suitable relation. (30 points)\n\n**d.** Find the height at which $Ra_L=10^9$. Explain why retaining the original coefficient for every height can mislead. (15 points)",
        "rubric": [
          {
            "id": "part-a",
            "label": "Part a",
            "fullCredit": "Use film temperature in kelvin for beta, compute Pr and Rayleigh, and justify the laminar choice.",
            "commonPartialError": "A numerical result without the model choice, units, or requested comparison is incomplete."
          },
          {
            "id": "part-b",
            "label": "Part b",
            "fullCredit": "Use the mean Nusselt relation, one-face area, and units to obtain about 20.16 W.",
            "commonPartialError": "A numerical result without the model choice, units, or requested comparison is incomplete."
          },
          {
            "id": "part-c",
            "label": "Part c",
            "fullCredit": "Recheck Rayleigh and use the all-range relation to obtain about 46.28 W.",
            "commonPartialError": "A numerical result without the model choice, units, or requested comparison is incomplete."
          },
          {
            "id": "part-d",
            "label": "Part d",
            "fullCredit": "Derive the cube-root height, obtain about 0.688 m, and explain why the coefficient changes.",
            "commonPartialError": "A numerical result without the model choice, units, or requested comparison is incomplete."
          }
        ],
        "sources": [
          {
            "label": "Original Perpan UP3 mock · ES01",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 9.5 and 9.6.1, Eq. 9.23, 9.25, 9.26 and 9.27; 603 to 607 (printed pages)."
          }
        ]
      },
      {
        "id": "up3-es07",
        "title": "Size an exchanger with fouling",
        "topic": "Heat exchangers",
        "prompt": "An ideal counterflow plate heat exchanger cools oil from $120^\\circ\\mathrm C$ to $70^\\circ\\mathrm C$. Oil flow is $0.80\\,\\mathrm{kg/s}$ with $c_{p,h}=2200\\,\\mathrm{J/(kg\\,K)}$. Water enters at $25^\\circ\\mathrm C$ with flow $0.60\\,\\mathrm{kg/s}$ and $c_{p,c}=4180\\,\\mathrm{J/(kg\\,K)}$. Both sides use the same reference area. Plate thickness is $1.0\\,\\mathrm{mm}$ and conductivity is $16\\,\\mathrm{W/(m\\,K)}$. Use the supplied coefficients and fouling resistances. Assume steady state, fixed specific heats, no phase change, and no heat loss. The ideal arrangement has correction factor one.\n\n### Given data\n\n- $\\dot m_h$ = 0.8 kg/s. Supplied practice data.\n- $c_{p,h}$ = 2200 J/(kg K). Supplied practice data.\n- $T_{h,i}$ = 120 °C. Supplied practice data.\n- $T_{h,o}$ = 70 °C. Supplied practice data.\n- $\\dot m_c$ = 0.6 kg/s. Supplied practice data.\n- $c_{p,c}$ = 4180 J/(kg K). Supplied practice data.\n- $T_{c,i}$ = 25 °C. Supplied practice data.\n- $h_h$ = 500 W/(m² K). Supplied practice data.\n- $h_c$ = 1600 W/(m² K). Supplied practice data.\n- $\\delta_w$ = 0.001 m. Supplied practice data.\n- $k_w$ = 16 W/(m K). Supplied practice data.\n- $R_{f,h}^{\\prime\\prime}$ = 0.0002 m² K/W. Supplied practice data.\n- $R_{f,c}^{\\prime\\prime}$ = 0.0001 m² K/W. Supplied practice data.\n\n### Tasks\n\n**a.** Find heat rate, both heat-capacity rates, and water outlet temperature. (25 points)\n\n**b.** Find $U$ with and without fouling. Show every resistance on the same area basis. (25 points)\n\n**c.** Find counterflow LMTD and the area needed with fouling. How much larger is this than the clean area? (30 points)\n\n**d.** For parallel flow with the same outlet targets, find required area and assess whether the target is thermally possible. (20 points)",
        "rubric": [
          {
            "id": "part-a",
            "label": "Part a",
            "fullCredit": "Balance 88 kW between oil and water and obtain a water outlet near 60.09 °C.",
            "commonPartialError": "A numerical result without the model choice, units, or requested comparison is incomplete."
          },
          {
            "id": "part-b",
            "label": "Part b",
            "fullCredit": "Show all five series terms and distinguish fouled 334.73 from clean 372.09 W/(m² K).",
            "commonPartialError": "A numerical result without the model choice, units, or requested comparison is incomplete."
          },
          {
            "id": "part-c",
            "label": "Part c",
            "fullCredit": "Pair counterflow endpoints, find LMTD about 52.10 K and fouled area about 5.046 m², an 11.16% increase.",
            "commonPartialError": "A numerical result without the model choice, units, or requested comparison is incomplete."
          },
          {
            "id": "part-d",
            "label": "Part d",
            "fullCredit": "Check positive parallel-flow terminal differences and obtain about 6.983 m².",
            "commonPartialError": "A numerical result without the model choice, units, or requested comparison is incomplete."
          }
        ],
        "sources": [
          {
            "label": "Original Perpan UP3 mock · ES07",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 11.2 to 11.3 and 11.5; 708 to 718, 730 to 739."
          }
        ]
      }
    ]
  },
  "up3-essay-b": {
    "title": "UP3 · Essays B",
    "term": "UP-3",
    "aliases": [
      "UP3",
      "UP 3"
    ],
    "description": "Boiling and film condensation. All questions come from the existing Perpan mock.",
    "instructions": [
      "Prepare paper and a calculator. You can keep the formula sheet open.",
      "Practice time is 60 minutes. It follows the original mock and is not a claim about official UP3 duration.",
      "Attempt every question. Solutions open after you finish the session.",
      "Allow about 30 minutes per essay. Explain the model, steps, units, and result limits. Use the rubric for self-assessment."
    ],
    "formulaSheet": up3FormulaSheetEn,
    "sources": [
      {
        "label": "UP1 essays 2025/2026",
        "note": "Exam-format reference used by the original mock; mock questions remain original practice exercises."
      },
      {
        "label": "UP2 essays 2025/2026",
        "note": "Exam-format reference used by the original mock; mock questions remain original practice exercises."
      },
      {
        "label": "UP3 essays 2025/2026",
        "note": "Exam-format reference used by the original mock; mock questions remain original practice exercises."
      },
      {
        "label": "UP2 multiple choice 2025/2026",
        "note": "Exam-format reference used by the original mock; mock questions remain original practice exercises."
      },
      {
        "label": "MC3 year 2022, question-format reference",
        "note": "Exam-format reference used by the original mock; mock questions remain original practice exercises."
      }
    ],
    "questions": [
      {
        "id": "up3-es03",
        "title": "Nucleate boiling and critical heat flux",
        "topic": "Boiling",
        "prompt": "The upper face of a clean polished copper plate, $0.15\\times0.15\\,\\mathrm m$, heats saturated water at 1 atm. Surface temperature is $110\\,^{\\circ}\\mathrm C$, and nucleate boiling is established. Insulate the other surfaces. Use Rohsenow for heat flux and the large-horizontal-surface critical-flux relation with $C_{CHF}=0.149$. The supplied properties are rounded practice values. Ignore heat loss to anything other than the water.\n\n### Given data\n\n- $A$ = 0.0225 m². Heater upper-face area.\n- $T_s$ = 110 °C. Surface temperature.\n- $T_{sat}$ = 100 °C. Saturated water near 1 atm.\n- $\\rho_l$ = 957.9 kg/m³. Saturated liquid density.\n- $\\rho_v$ = 0.5956 kg/m³. Saturated vapour density.\n- $\\mu_l$ = 2.79 × 10⁻⁴ Pa s. Liquid dynamic viscosity.\n- $c_{p,l}$ = 4217 J/(kg K). Liquid specific heat.\n- $Pr_l$ = 1.76 . Liquid Prandtl number.\n- $h_{fg}$ = 2.257 × 10⁶ J/kg. Latent heat of vaporization.\n- $\\sigma$ = 0.0589 N/m. Surface tension.\n- $C_{s,f}$ = 0.0128 . Water and polished copper pair, Table 10.1.\n- $n$ = 1 . Prandtl exponent for that pair.\n- $C_{CHF}$ = 0.149 . Large horizontal-surface coefficient.\n- $g$ = 9.81 m/s². Gravitational acceleration.\n\n### Tasks\n\n**a.** Find $\\Delta T_e$, heat flux, boiling coefficient, and power entering the water. (45 points)\n\n**b.** Find the evaporation rate. (15 points)\n\n**c.** Find critical heat flux and the working-to-critical flux ratio. (25 points)\n\n**d.** Explain why the nucleate-boiling relation cannot extend to arbitrarily high surface temperatures. (15 points)",
        "rubric": [
          {
            "id": "part-a",
            "label": "Part a",
            "fullCredit": "Use 10 K superheat and Rohsenow to obtain about 143.4 kW/m², 14.34 kW/(m² K), and 3.228 kW.",
            "commonPartialError": "A numerical result without the model choice, units, or requested comparison is incomplete."
          },
          {
            "id": "part-b",
            "label": "Part b",
            "fullCredit": "Use the saturated energy balance to obtain about 1.430 g/s.",
            "commonPartialError": "A numerical result without the model choice, units, or requested comparison is incomplete."
          },
          {
            "id": "part-c",
            "label": "Part c",
            "fullCredit": "Compute the specified critical flux and the 11.40% working ratio.",
            "commonPartialError": "A numerical result without the model choice, units, or requested comparison is incomplete."
          },
          {
            "id": "part-d",
            "label": "Part d",
            "fullCredit": "Explain the loss of wetting near the peak and why a new regime needs a new model.",
            "commonPartialError": "A numerical result without the model choice, units, or requested comparison is incomplete."
          }
        ],
        "sources": [
          {
            "label": "Original Perpan UP3 mock · ES03",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.3 and 10.4.1 to 10.4.2, Eq. 10.5, 10.6 and Table 10.1; 656 to 663 (printed pages)."
          }
        ]
      },
      {
        "id": "up3-es05",
        "title": "Condensing plate and the waveless-film limit",
        "topic": "Condensation",
        "prompt": "Pure saturated steam at $100^\\circ\\mathrm C$ condenses on one face of a vertical plate of height $L=0.080\\,\\mathrm m$ and width $b=0.30\\,\\mathrm m$. The wall stays at $97^\\circ\\mathrm C$. Ignore vapour shear, other gases, and wall resistance. The supplied liquid properties approximate the film state at $98.5^\\circ\\mathrm C$; vapour density and latent heat use $100^\\circ\\mathrm C$. Use the Nusselt model with corrected latent heat. A waveless film requires $Re_\\delta\\le30$.\n\n### Given data\n\n- $L$ = 0.08 m. Height measured from the upper edge.\n- $b$ = 0.3 m. Width; only one active face.\n- $T_{sat}$ = 100 °C. Supplied practice data.\n- $T_s$ = 97 °C. Supplied practice data.\n- $\\rho_l$ = 962 kg/m³. Supplied practice data.\n- $\\rho_v$ = 0.598 kg/m³. Supplied practice data.\n- $\\mu_l$ = 0.000286 Pa s. Supplied practice data.\n- $k_l$ = 0.68 W/(m K). Supplied practice data.\n- $c_{p,l}$ = 4215 J/(kg K). Supplied practice data.\n- $h_{fg}$ = 2257000 J/kg. Supplied practice data.\n- $g$ = 9.81 m/s². Supplied practice data.\n\n### Tasks\n\n**a.** Find $h_{fg}^{\\prime}$, the average coefficient, and total heat transfer from the active face. (30 points)\n\n**b.** Find condensate rate and $Re_\\delta$. Check the waveless-film assumption. (25 points)\n\n**c.** Find the lower-edge local coefficient and film thickness using $h_L=3\\bar h_L/4$ and $\\delta_L=k_l/h_L$. (20 points)\n\n**d.** With fixed temperatures, width, and properties, find the largest height satisfying $Re_\\delta\\le30$. Assess a proposed $0.12\\,\\mathrm m$ plate. (25 points)",
        "rubric": [
          {
            "id": "part-a",
            "label": "Part a",
            "fullCredit": "Use corrected latent heat and the average Nusselt relation to obtain about 1.189 kW.",
            "commonPartialError": "A numerical result without the model choice, units, or requested comparison is incomplete."
          },
          {
            "id": "part-b",
            "label": "Part b",
            "fullCredit": "Calculate about 1.890 kg/h and Reynolds 24.47; compare with thirty.",
            "commonPartialError": "A numerical result without the model choice, units, or requested comparison is incomplete."
          },
          {
            "id": "part-c",
            "label": "Part c",
            "fullCredit": "Use the local rather than average coefficient and obtain thickness about 54.89 micrometres.",
            "commonPartialError": "A numerical result without the model choice, units, or requested comparison is incomplete."
          },
          {
            "id": "part-d",
            "label": "Part d",
            "fullCredit": "Derive the height scaling, obtain about 0.1049 m, and flag the 0.12 m proposal as outside the waveless range.",
            "commonPartialError": "A numerical result without the model choice, units, or requested comparison is incomplete."
          }
        ],
        "sources": [
          {
            "label": "Original Perpan UP3 mock · ES05",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.7 to 10.8, Eq. 10.27 to 10.36; 675 to 680."
          }
        ]
      }
    ]
  },
  "up3-essay-c": {
    "title": "UP3 · Essays C",
    "term": "UP-3",
    "aliases": [
      "UP3",
      "UP 3"
    ],
    "description": "Plate orientation and effectiveness-NTU. All questions come from the existing Perpan mock.",
    "instructions": [
      "Prepare paper and a calculator. You can keep the formula sheet open.",
      "Practice time is 60 minutes. It follows the original mock and is not a claim about official UP3 duration.",
      "Attempt every question. Solutions open after you finish the session.",
      "Allow about 30 minutes per essay. Explain the model, steps, units, and result limits. Use the rubric for self-assessment."
    ],
    "formulaSheet": up3FormulaSheetEn,
    "sources": [
      {
        "label": "UP1 essays 2025/2026",
        "note": "Exam-format reference used by the original mock; mock questions remain original practice exercises."
      },
      {
        "label": "UP2 essays 2025/2026",
        "note": "Exam-format reference used by the original mock; mock questions remain original practice exercises."
      },
      {
        "label": "UP3 essays 2025/2026",
        "note": "Exam-format reference used by the original mock; mock questions remain original practice exercises."
      },
      {
        "label": "UP2 multiple choice 2025/2026",
        "note": "Exam-format reference used by the original mock; mock questions remain original practice exercises."
      },
      {
        "label": "MC3 year 2022, question-format reference",
        "note": "Exam-format reference used by the original mock; mock questions remain original practice exercises."
      }
    ],
    "questions": [
      {
        "id": "up3-es02",
        "title": "Two faces of a horizontal plate",
        "topic": "Free convection",
        "prompt": "A thin horizontal plate measures $0.40\\times0.40\\,\\mathrm m$ and stays at $70\\,^{\\circ}\\mathrm C$. Both faces meet still air at $30\\,^{\\circ}\\mathrm C$. Ignore edges, radiation, and interaction between the two flows. Use $L_c=A_s/P$ for each face. The hot upper face uses $\\overline{Nu}=0.54Ra^{1/4}$; the lower face uses $\\overline{Nu}=0.52Ra^{1/5}$. All values are synthetic practice data.\n\n### Given data\n\n- $a$ = 0.40 m. Square side length.\n- $T_s$ = 70 °C. Plate temperature.\n- $T_\\infty$ = 30 °C. Air temperature.\n- $k$ = 0.0280 W/(m K). Conductivity at the 50 °C film state.\n- $\\nu$ = 1.81 × 10⁻⁵ m²/s. Kinematic viscosity.\n- $\\alpha$ = 2.56 × 10⁻⁵ m²/s. Thermal diffusivity.\n- $\\beta$ = 1/323.15 K⁻¹. Volumetric expansion coefficient.\n- $g$ = 9.81 m/s². Gravitational acceleration.\n\n### Tasks\n\n**a.** Find one-face area, perimeter, $L_c$, $Pr$, and $Ra_{L_c}$. (25 points)\n\n**b.** Find each face coefficient and heat-transfer rate. (40 points)\n\n**c.** Find the minimum heater power required by this model. What fraction leaves through the upper face? (20 points)\n\n**d.** Explain the difference between the faces and check both correlation ranges. (15 points)",
        "rubric": [
          {
            "id": "part-a",
            "label": "Part a",
            "fullCredit": "Distinguish one-face area from area/perimeter and calculate Pr and Rayleigh.",
            "commonPartialError": "A numerical result without the model choice, units, or requested comparison is incomplete."
          },
          {
            "id": "part-b",
            "label": "Part b",
            "fullCredit": "Use different orientation correlations and obtain about 38.93 W above and 17.91 W below.",
            "commonPartialError": "A numerical result without the model choice, units, or requested comparison is incomplete."
          },
          {
            "id": "part-c",
            "label": "Part c",
            "fullCredit": "Sum the two rates to about 56.84 W and calculate an upper-face fraction of 68.50%.",
            "commonPartialError": "A numerical result without the model choice, units, or requested comparison is incomplete."
          },
          {
            "id": "part-d",
            "label": "Part d",
            "fullCredit": "Explain buoyancy direction and verify the ranges for both correlations.",
            "commonPartialError": "A numerical result without the model choice, units, or requested comparison is incomplete."
          }
        ],
        "sources": [
          {
            "label": "Original Perpan UP3 mock · ES02",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 9.6.2, Eq. 9.29 to 9.32; 608 to 610 (printed pages)."
          }
        ]
      },
      {
        "id": "up3-es08",
        "title": "Rate an existing exchanger with NTU",
        "topic": "Heat exchangers",
        "prompt": "A counterflow heat exchanger has area $A=3.00\\,\\mathrm{m^2}$ and overall coefficient $U=480\\,\\mathrm{W/(m^2K)}$. Hot water enters at $90^\\circ\\mathrm C$ with flow $0.70\\,\\mathrm{kg/s}$ and $c_{p,h}=4180\\,\\mathrm{J/(kg\\,K)}$. Cold oil enters at $25^\\circ\\mathrm C$ with flow $1.10\\,\\mathrm{kg/s}$ and $c_{p,c}=2100\\,\\mathrm{J/(kg\\,K)}$. Both outlet temperatures are unknown. Assume steady state, no phase change, no heat loss, and fixed properties. Keep $U$ fixed when assessing a larger exchanger.\n\n### Given data\n\n- $A$ = 3 m². Supplied practice data.\n- $U$ = 480 W/(m² K). Supplied practice data.\n- $\\dot m_h$ = 0.7 kg/s. Supplied practice data.\n- $c_{p,h}$ = 4180 J/(kg K). Supplied practice data.\n- $T_{h,i}$ = 90 °C. Supplied practice data.\n- $\\dot m_c$ = 1.1 kg/s. Supplied practice data.\n- $c_{p,c}$ = 2100 J/(kg K). Supplied practice data.\n- $T_{c,i}$ = 25 °C. Supplied practice data.\n- $T_{c,o,target}$ = 60 °C. Target in part d.\n\n### Tasks\n\n**a.** Find $C_{min}$, $C_{max}$, $C_r$, and NTU. Explain why this method fits the available data. (20 points)\n\n**b.** Find effectiveness, heat rate, and both counterflow outlet temperatures. (35 points)\n\n**c.** With the same area and $U$, find parallel-flow heat rate and compare it with counterflow. (20 points)\n\n**d.** The oil must leave at $60^\\circ\\mathrm C$ in counterflow. Find the required area, hot-water outlet temperature, and thermal feasibility. (25 points)",
        "rubric": [
          {
            "id": "part-a",
            "label": "Part a",
            "fullCredit": "Compare both capacity rates and obtain Cr about 0.7895 and NTU about 0.6234.",
            "commonPartialError": "A numerical result without the model choice, units, or requested comparison is incomplete."
          },
          {
            "id": "part-b",
            "label": "Part b",
            "fullCredit": "Use counterflow effectiveness to obtain about 60.03 kW, hot outlet 69.48 °C, and cold outlet 50.99 °C.",
            "commonPartialError": "A numerical result without the model choice, units, or requested comparison is incomplete."
          },
          {
            "id": "part-c",
            "label": "Part c",
            "fullCredit": "Use parallel-flow effectiveness and both balances to obtain about 56.41 kW.",
            "commonPartialError": "A numerical result without the model choice, units, or requested comparison is incomplete."
          },
          {
            "id": "part-d",
            "label": "Part d",
            "fullCredit": "Invert target effectiveness for area about 5.021 m², find hot outlet 62.37 °C, and check both endpoint differences.",
            "commonPartialError": "A numerical result without the model choice, units, or requested comparison is incomplete."
          }
        ],
        "sources": [
          {
            "label": "Original Perpan UP3 mock · ES08",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 11.4 to 11.5, Table 11.3 to 11.4; 722 to 739."
          }
        ]
      }
    ]
  },
  "up3-essay-d": {
    "title": "UP3 · Essays D",
    "term": "UP-3",
    "aliases": [
      "UP3",
      "UP 3"
    ],
    "description": "Heater limits and condenser tube arrangements. All questions come from the existing Perpan mock.",
    "instructions": [
      "Prepare paper and a calculator. You can keep the formula sheet open.",
      "Practice time is 60 minutes. It follows the original mock and is not a claim about official UP3 duration.",
      "Attempt every question. Solutions open after you finish the session.",
      "Allow about 30 minutes per essay. Explain the model, steps, units, and result limits. Use the rubric for self-assessment."
    ],
    "formulaSheet": up3FormulaSheetEn,
    "sources": [
      {
        "label": "UP1 essays 2025/2026",
        "note": "Exam-format reference used by the original mock; mock questions remain original practice exercises."
      },
      {
        "label": "UP2 essays 2025/2026",
        "note": "Exam-format reference used by the original mock; mock questions remain original practice exercises."
      },
      {
        "label": "UP3 essays 2025/2026",
        "note": "Exam-format reference used by the original mock; mock questions remain original practice exercises."
      },
      {
        "label": "UP2 multiple choice 2025/2026",
        "note": "Exam-format reference used by the original mock; mock questions remain original practice exercises."
      },
      {
        "label": "MC3 year 2022, question-format reference",
        "note": "Exam-format reference used by the original mock; mock questions remain original practice exercises."
      }
    ],
    "questions": [
      {
        "id": "up3-es04",
        "title": "Find heater temperature from power",
        "topic": "Boiling",
        "prompt": "A clean polished copper plate has an active upper face of $0.10\\times0.10\\,\\mathrm m$. It supplies a net $800\\,\\mathrm W$ to saturated water at 1 atm in nucleate boiling. Use the supplied properties and correlations. For this design exercise, limit working flux to 40% of the estimated critical flux for a large horizontal surface. This 40% criterion belongs to the question; it is not a universal safety rule. Ignore property changes and all heat losses.\n\n### Given data\n\n- $A$ = 0.0100 m². Active upper-face area.\n- $q$ = 800 W. Initial net power.\n- $f_{batas}$ = 0.40 . Question-defined critical-flux fraction.\n- $T_{sat}$ = 100 °C. Saturated water near 1 atm.\n- $\\rho_l$ = 957.9 kg/m³. Saturated liquid density.\n- $\\rho_v$ = 0.5956 kg/m³. Saturated vapour density.\n- $\\mu_l$ = 2.79 × 10⁻⁴ Pa s. Liquid dynamic viscosity.\n- $c_{p,l}$ = 4217 J/(kg K). Liquid specific heat.\n- $Pr_l$ = 1.76 . Liquid Prandtl number.\n- $h_{fg}$ = 2.257 × 10⁶ J/kg. Latent heat of vaporization.\n- $\\sigma$ = 0.0589 N/m. Surface tension.\n- $C_{s,f}$ = 0.0128 . Water and polished copper pair, Table 10.1.\n- $n$ = 1 . Prandtl exponent for that pair.\n- $C_{CHF}$ = 0.149 . Large horizontal-surface coefficient.\n- $g$ = 9.81 m/s². Gravitational acceleration.\n\n### Tasks\n\n**a.** Find initial heat flux, superheat, surface temperature, and boiling coefficient. (40 points)\n\n**b.** At 1600 W, find the new surface temperature and explain why superheat does not double. (25 points)\n\n**c.** Find the largest power under the 40% critical-flux criterion and the Rohsenow surface-temperature estimate at that power. (25 points)\n\n**d.** Name two checks needed before using these results for a real heater. (10 points)",
        "rubric": [
          {
            "id": "part-a",
            "label": "Part a",
            "fullCredit": "Divide power by area and invert Rohsenow to obtain about 108.23 °C and 9.719 kW/(m² K).",
            "commonPartialError": "A numerical result without the model choice, units, or requested comparison is incomplete."
          },
          {
            "id": "part-b",
            "label": "Part b",
            "fullCredit": "Use the cube-root power ratio and obtain about 110.37 °C.",
            "commonPartialError": "A numerical result without the model choice, units, or requested comparison is incomplete."
          },
          {
            "id": "part-c",
            "label": "Part c",
            "fullCredit": "Apply the flux criterion to obtain about 5.035 kW and 115.20 °C.",
            "commonPartialError": "A numerical result without the model choice, units, or requested comparison is incomplete."
          },
          {
            "id": "part-d",
            "label": "Part d",
            "fullCredit": "Give at least two relevant checks, such as surface state, wetting, pressure, or correlation uncertainty.",
            "commonPartialError": "A numerical result without the model choice, units, or requested comparison is incomplete."
          }
        ],
        "sources": [
          {
            "label": "Original Perpan UP3 mock · ES04",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.4.1 to 10.4.2, Eq. 10.5, 10.6 and Table 10.1; 660 to 663 (printed pages)."
          }
        ]
      },
      {
        "id": "up3-es06",
        "title": "Rearrange condenser tubes",
        "topic": "Condensation",
        "prompt": "Six smooth horizontal tubes form one vertical column. Each has outside diameter $D=0.025\\,\\mathrm m$, length $\\ell=1.20\\,\\mathrm m$, and uniform temperature $80^\\circ\\mathrm C$. Pure saturated steam at $100^\\circ\\mathrm C$ condenses outside them. Use $C=0.729$ for a single tube and the empirical whole-column mean $\\bar h_N=\\bar h_1N^{-1/6}$. Ignore vapour shear and wall resistance. Supplied liquid properties approximate the film state at $90^\\circ\\mathrm C$. Vapour supply and wall cooling can maintain the stated temperatures.\n\n### Given data\n\n- $N$ = 6 tubes. Count in one vertical column.\n- $D$ = 0.025 m. Supplied practice data.\n- $\\ell$ = 1.2 m. Supplied practice data.\n- $T_{sat}$ = 100 °C. Supplied practice data.\n- $T_s$ = 80 °C. Supplied practice data.\n- $\\rho_l$ = 965.3 kg/m³. Supplied practice data.\n- $\\rho_v$ = 0.598 kg/m³. Supplied practice data.\n- $\\mu_l$ = 0.000315 Pa s. Supplied practice data.\n- $k_l$ = 0.677 W/(m K). Supplied practice data.\n- $c_{p,l}$ = 4205 J/(kg K). Supplied practice data.\n- $h_{fg}$ = 2257000 J/kg. Supplied practice data.\n- $g$ = 9.81 m/s². Supplied practice data.\n\n### Tasks\n\n**a.** Find corrected latent heat, the top-tube coefficient, and the whole-column mean. (30 points)\n\n**b.** Find total heat-transfer and condensate rates for all six tubes. (25 points)\n\n**c.** Rearrange the tubes as two separate columns of three, with no drainage between columns. Find new heat rate and percentage gain. (25 points)\n\n**d.** Find the overestimate if every tube in the original column uses the single-tube coefficient. Explain model limits and the effect of air entering the condenser. (20 points)",
        "rubric": [
          {
            "id": "part-a",
            "label": "Part a",
            "fullCredit": "Apply the corrected latent heat and outside-tube relation, then the six-tube factor.",
            "commonPartialError": "A numerical result without the model choice, units, or requested comparison is incomplete."
          },
          {
            "id": "part-b",
            "label": "Part b",
            "fullCredit": "Use all six curved areas once and obtain about 87.38 kW and 135.92 kg/h.",
            "commonPartialError": "A numerical result without the model choice, units, or requested comparison is incomplete."
          },
          {
            "id": "part-c",
            "label": "Part c",
            "fullCredit": "Keep area fixed, use the three-tube mean, and obtain about 98.08 kW and a 12.25% gain.",
            "commonPartialError": "A numerical result without the model choice, units, or requested comparison is incomplete."
          },
          {
            "id": "part-d",
            "label": "Part d",
            "fullCredit": "Calculate about 34.80% overestimate and explain drainage, pure-vapour, and gas-resistance limits.",
            "commonPartialError": "A numerical result without the model choice, units, or requested comparison is incomplete."
          }
        ],
        "sources": [
          {
            "label": "Original Perpan UP3 mock · ES06",
            "note": "Original practice data and model; question and supplied correlations."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "note": "Reference cited in the original mock: section 10.9, Eq. 10.46 and 10.49; 10.7, Eq. 10.27; 678, 684 to 688."
          }
        ]
      }
    ]
  }
};
