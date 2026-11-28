import type { CourseTranslation } from '@tutor/core';

// Reviewed static English overlay for all 46 lessons. Source IDs and physics stay unchanged.
export const english: CourseTranslation = {
  "title": "Basic Mechanical Vibrations",
  "subtitle": "Lessons, concept practice, and 25 worked problems from eight exam sets, 2023 to 2025.",
  "semester": "Semester 1",
  "modules": {
    "gmd-basics": {
      "title": "Fundamentals and free vibration",
      "items": {
        "gmd-study-guide": {
          "title": "Choose a study sequence and check exam coverage",
          "body": "Start with the lessons if you need to organize the concepts. If you are preparing for an exam, select **By exam** in the table of contents, then open the problem you want to study. Each worked problem includes the given information, what to find, model assumptions, calculation steps, and reasons for choosing the method.\n\n## A study sequence you can follow\n\n1. **Build the model.** Choose coordinates, draw forces and inertia terms, and establish the motion constraints between parts.\n2. **Choose the response type.** Distinguish free vibration, harmonic forcing, base excitation, and two-degree-of-freedom systems.\n3. **Follow the solution step by step.** Try the decision check before revealing the reasoning or the next result.\n4. **Work through the practice.** Start with concept questions, continue to guided tasks, then write an essay with progressively less help.\n\nWhen using a simulation, press Play/Pause and adjust the available parameters. The motion, graph, and readouts come from the same model. Dashed arrows in a free-body diagram indicate D'Alembert inertia forces or couples. Example values in symbolic problems have a specific label.\n\n## Available exams\n\n| Academic year group | Midterm 1 | Midterm 2 | Final exam |\n| --- | --- | --- | --- |\n| 2023 | 3 problems | 3 problems | Not in the source folder |\n| 2024 | 3 problems | 3 problems | 3 problems |\n| 2025 | 3 problems | 4 problems | 3 problems |\n\nAll 25 main problems include their subquestions. The year grouping follows the source folders and academic years on the papers. The 2024 final exam took place in January 2025.\n\nFor the 2024 final exam, the source contains pages 1 through 3 of four pages. All three problems and their total weight of 100% are readable; the fourth page is unavailable. The solutions derive the required equations from the lecture material. The 2024 Midterm 1 has a PDF and a photograph with different marks; the solutions cover both versions' requests.\n\n## References and limits\n\nThe lessons summarize Modules 1 through 12, including both parts of Module 6 and supporting worked examples. Older materials use **MS3110**, while the latest exams use **MS3104**. The ten chapters are organized by topic so that you can apply a concept across different exams.\n\nEvery worked problem includes the original paper and source link. If a numerical value is unavailable, the answer remains symbolic. If a calculation exceeds the small-angle limit or the source contains a typo, the corresponding problem explains it.\n\n- [Exam archive](https://drive.google.com/drive/u/0/folders/1InMTwxy3bBhfg7JZLz-k34y1T-9DoHA-)\n- [Lecture material](https://drive.google.com/drive/folders/1ErM3YgnK_VHI9v0bpUXZOgPiz3PnuOJa)\n\nSelect Indonesian or English in the language settings. Original exam evidence retains its original language.",
          "checkpoints": [
            "I can find problems by year and exam type.",
            "I can distinguish source data from simulation example values.",
            "I check the assumptions before applying a formula."
          ]
        },
        "gmd-basics-material": {
          "title": "Start with the motion, then build the model",
          "tags": [
            "coordinates",
            "D’Alembert",
            "free vibration"
          ],
          "examHook": {
            "prompt": "Exam questions often involve rods, springs, or rolling bodies. Before finding the frequency, which coordinates are sufficient to describe all their motion?",
            "targetOutcome": "You can choose coordinates, draw a D’Alembert force balance, and determine free response from two initial conditions."
          },
          "keyFormula": {
            "label": "Undamped free response",
            "note": "Coordinate x is measured from static equilibrium. The spring is linear, the mass is constant, and the external force after release is zero."
          },
          "body": "Start with the motion that the system is actually allowed to undergo. **Degrees of freedom** are the number of independent coordinates required to specify the system's position. Two bodies connected by an inextensible cable may still have only one degree of freedom. A rod that can both translate vertically and rotate has two.\n\n### Example: initial conditions determine amplitude\n\nConsider a learning example with $m=2\\,\\text{kg}$ and $k=200\\,\\text{N/m}$. The mass starts at $x_0=20\\,\\text{mm}$ with $v_0=0{,}10\\,\\text{m/s}$.\n\n1. Convert displacement to $0{,}020\\,\\text{m}$, then calculate $\\omega_n=\\sqrt{200/2}=10\\,\\text{rad/s}$.\n2. The cosine coefficient equals $x_0$. The sine coefficient must produce the initial velocity: $v_0/\\omega_n=0{,}010\\,\\text{m}$.\n3. Thus, $x(t)=0{,}020\\cos(10t)+0{,}010\\sin(10t)\\,\\text{m}$. Check by substituting $t=0$ and taking the time derivative.\n\n$$\\boxed{A=\\sqrt{x_0^2+(v_0/\\omega_n)^2}=22{,}36\\,\\text{mm},\\quad T_n=0{,}6283\\,\\text{s}}$$\n\nThe amplitude exceeds the initial displacement because the mass also carries energy from its initial velocity. Note that an angular frequency of $10\\,\\text{rad/s}$ is not $10\\,\\text{Hz}$.\n\n### Source scope\n\nOlder modules use the code MS3110; recent exams use MS3104. We match the terms and basic models to the source content, not to the year in which a file was uploaded.\n\nReferences: [Module 1: Introduction to mechanical vibrations, pp. 12 to 23](https://drive.google.com/file/d/11tqcS6DJzEqbM5USc2cFSHzbe5YLBR_w/view); [Module 2: Undamped one-degree-of-freedom vibration, pp. 2 to 17](https://drive.google.com/file/d/12aIDHkwa0stnL1DKju9xZoJHmwZGR8RG/view).",
          "microUnits": [
            {
              "title": "Choose coordinates and the zero position",
              "intuition": "Choose coordinates that make the constraints between parts easy to write. For a vertical spring, we usually measure displacement from the equilibrium position after hanging the load.",
              "formal": "If $y$ is measured from the unloaded spring length, $m\\ddot y=mg-ky$. Write $y=\\Delta+x$ and $k\\Delta=mg$. We obtain $m\\ddot x+kx=0$. Here $m$ is mass (kg), $k$ is stiffness (N/m), $g$ is gravitational acceleration (m/s²), and $\\Delta$ and $x$ are lengths (m).",
              "validityBounds": "Removing mg applies to a linear translational spring with constant gravity. For a pendulum, gravity still provides the restoring moment.",
              "decisionCheck": {
                "prompt": "You move the zero of a vertical spring from its unloaded length to static equilibrium. What changes?",
                "explanation": "Substituting $y=\\Delta+x$ gives $m\\ddot x+kx=mg-k\\Delta=0$. The coefficients $m$ and $k$ stay the same.",
                "options": [
                  {
                    "label": "The frequency changes because weight disappears.",
                    "feedback": "Weight still acts. Moving the zero position only removes the constant term from the equation.",
                    "id": "gmd-basics-u1-q-o1"
                  },
                  {
                    "label": "The constant term disappears; the frequency stays the same.",
                    "feedback": "Correct. Stiffness and mass do not change when we move the zero position.",
                    "id": "gmd-basics-u1-q-o2"
                  },
                  {
                    "label": "The effective mass becomes zero.",
                    "feedback": "Mass still provides inertia even when static forces balance.",
                    "id": "gmd-basics-u1-q-o3"
                  }
                ]
              },
              "id": "gmd-basics-u1"
            },
            {
              "title": "Use consistent signs for forces and inertia",
              "intuition": "Choose a positive direction, then draw the real forces on the isolated body. D’Alembert's principle adds an inertia force to help form the balance.",
              "formal": "For a mass: $\\sum F_{\\text{real}}-m\\ddot x=0$. For a body rotating about a fixed point: $\\sum M_O-J_O\\ddot\\theta=0$. The inertia force is not an additional contact force. Distinguish its arrow with a dashed line. $J_O$ is mass moment of inertia (kg m²), $\\theta$ is angle (rad), and $M_O$ is moment of force (N m).",
              "validityBounds": "Do not count inertia twice: choose either D’Alembert's balance with zero on the right or Newton's form, then stay consistent.",
              "decisionCheck": {
                "prompt": "A spring pulls the mass left when $x>0$. With right positive, which balance is correct?",
                "explanation": "The balance $-kx-m\\ddot x=0$ is equivalent to $m\\ddot x+kx=0$. For $x>0$, acceleration is negative.",
                "options": [
                  {
                    "label": "$-kx-m\\ddot x=0$",
                    "feedback": "Correct. The real force points left and the inertia term has a negative sign.",
                    "id": "gmd-basics-u2-q-o1"
                  },
                  {
                    "label": "$kx-m\\ddot x=0$",
                    "feedback": "The spring-force sign is wrong. The spring must pull back toward equilibrium.",
                    "id": "gmd-basics-u2-q-o2"
                  },
                  {
                    "label": "$-kx-m\\ddot x=m\\ddot x$",
                    "feedback": "Inertia is counted twice. The right side of a D’Alembert balance must be zero.",
                    "id": "gmd-basics-u2-q-o3"
                  }
                ]
              },
              "id": "gmd-basics-u2"
            },
            {
              "title": "Distinguish frequency, period, and initial conditions",
              "intuition": "Mass and stiffness determine the rate of oscillation. How the body is released determines its amplitude and phase. We need the initial displacement and velocity to write a particular response.",
              "formal": "$$\\omega_n=\\sqrt{k/m},\\quad f_n=\\frac{\\omega_n}{2\\pi},\\quad T_n=\\frac{2\\pi}{\\omega_n}.$$ Frequency $f_n$ is in Hz, period $T_n$ in seconds, and $\\omega_n$ in rad/s. For $x=A\\cos(\\omega_n t-\\phi)$, amplitude $A=\\sqrt{x_0^2+(v_0/\\omega_n)^2}$.",
              "validityBounds": "These formulas apply to a linear undamped free system. Increasing amplitude can change frequency if the spring or geometry is no longer linear.",
              "decisionCheck": {
                "prompt": "The same mass is released from twice the initial displacement. The spring stays linear and the initial velocity is zero. What do you predict?",
                "explanation": "If $v_0=0$, the response is $x=x_0\\cos\\omega_n t$. Doubling $x_0$ does not change the argument of the cosine.",
                "options": [
                  {
                    "label": "The period doubles.",
                    "feedback": "Period does not depend on amplitude in this linear model.",
                    "id": "gmd-basics-u3-q-o1"
                  },
                  {
                    "label": "The frequency doubles.",
                    "feedback": "Frequency depends on k/m, which stays the same.",
                    "id": "gmd-basics-u3-q-o2"
                  },
                  {
                    "label": "Amplitude doubles; period stays the same.",
                    "feedback": "Correct. Initial conditions change the size of the motion, not the linear model's frequency.",
                    "id": "gmd-basics-u3-q-o3"
                  }
                ]
              },
              "id": "gmd-basics-u3"
            },
            {
              "title": "Check the small-angle condition",
              "intuition": "For a pendulum, weight restores the body toward its lowest position. We can approximate the sine by the angle only when the angular displacement is sufficiently small.",
              "formal": "A point-mass pendulum satisfies $mL^2\\ddot\\theta+mgL\\sin\\theta=0$. If $\\sin\\theta\\approx\\theta$, we obtain $\\omega_n=\\sqrt{g/L}$. For a rigid rod, replace $mL^2$ with $J_O$ and use the distance to its center of mass as the weight moment arm.",
              "validityBounds": "Use radians in the sine approximation. At large amplitudes, pendulum period depends on amplitude; the small-angle formula is no longer exact.",
              "decisionCheck": {
                "prompt": "A pendulum has an initial displacement of 60°. How should you use the small-angle frequency formula?",
                "explanation": "Converting to radians fixes the units. The model's accuracy still depends on the size of the angle.",
                "options": [
                  {
                    "label": "Use it as an exact result because mass does not appear.",
                    "feedback": "The absence of mass does not make the small-angle approximation valid at large angles.",
                    "id": "gmd-basics-u4-q-o1"
                  },
                  {
                    "label": "State that it is an approximation, or use the full sine model.",
                    "feedback": "Correct. We need to respect the limit of the geometric approximation.",
                    "id": "gmd-basics-u4-q-o2"
                  },
                  {
                    "label": "Convert 60° to radians, then treat the result as exact.",
                    "feedback": "Unit conversion is necessary but does not eliminate the error in sin θ ≈ θ.",
                    "id": "gmd-basics-u4-q-o3"
                  }
                ]
              },
              "id": "gmd-basics-u4"
            }
          ],
          "derivations": [
            {
              "title": "From the general solution to two initial conditions",
              "content": "Start with $x=C\\cos\\omega_n t+D\\sin\\omega_n t$. At $t=0$, we obtain $x_0=C$. Differentiate: $\\dot x=-C\\omega_n\\sin\\omega_n t+D\\omega_n\\cos\\omega_n t$. Substituting $t=0$ gives $v_0=D\\omega_n$, so $D=v_0/\\omega_n$. Both constants now have units of length.",
              "id": "gmd-basics-deriv-ic"
            }
          ],
          "checkpoints": [
            "I can explain how the motion constraints determine the number of independent coordinates.",
            "I can distinguish real forces from inertia forces.",
            "I can check both initial conditions using x(t)."
          ],
          "simulation": {
            "title": "Mass, spring and force balance",
            "caption": "Sample values for exploration; the drawing follows the system layout. FBD arrows show reference directions, not force magnitudes.",
            "params": [
              {
                "label": "Initial displacement",
                "key": "amplitude"
              },
              {
                "label": "Damping ratio ζ",
                "key": "zeta"
              }
            ]
          }
        },
        "gmd-2023-uts1-1": {
          "title": "Period, static deflection, and energy",
          "source": "Midterm 1 2023 · Problem 1",
          "exam": {
            "term": "Midterm 1"
          },
          "statement": "Complete the three parts below.\n\n- **(a)** Find the oscillation period for $m=1\\,\\text{kg}$, $c=1\\,\\text{N s/m}$, and $k=16\\,\\text{N/m}$.\n- **(b)** Prove the relation between natural frequency and the static deflection of a vertical spring.\n- **(c)** Explain the limits of energy conservation for a damped system.",
          "given": [
            "$m=1\\,\\text{kg},\\quad c=1\\,\\text{N s/m},\\quad k=16\\,\\text{N/m}$.",
            "Static deflection of the vertical spring: $\\Delta$."
          ],
          "asked": "Find $T_d$, prove $\\omega_n=\\sqrt{g/\\Delta}$, and explain the role of energy loss.",
          "assumptions": [
            "The spring is linear, its mass is negligible, and damping is viscous.",
            "The static deflection in part (b) comes from the weight of the same mass."
          ],
          "sourceNotes": [
            "Part (c) refers to conservation of mechanical energy. An energy balance that includes dissipation remains valid."
          ],
          "steps": [
            {
              "title": "Distinguish the two frequencies",
              "content": "We need the time between successive peaks on the same side. Damping makes the oscillation frequency slightly lower than the undamped natural frequency.\n\n$$\\omega_n=\\sqrt{\\frac{k}{m}}=\\sqrt{\\frac{16}{1}}=4\\,\\text{rad/s},\\qquad c_c=2\\sqrt{km}=8\\,\\text{N s/m}.$$\n\n$$\\zeta=\\frac{c}{c_c}=0.125<1.$$\n\nThe value $\\zeta<1$ confirms that the system still oscillates.",
              "hint": "Check the damping regime before using a period formula.",
              "rationale": {
                "whyThisMethod": "Check the damping regime before using a period formula.",
                "commonPitfall": "Critically damped and overdamped systems have no oscillation period."
              },
              "checkpoint": {
                "prompt": "Which frequency sets the time between successive peaks?",
                "options": [
                  {
                    "label": "$\\omega_d$",
                    "feedback": "Correct. Peaks in the damped response follow the damped oscillation frequency.",
                    "id": "a"
                  },
                  {
                    "label": "Always $\\omega_n$",
                    "feedback": "Peaks in the damped response follow the damped oscillation frequency.",
                    "id": "b"
                  }
                ]
              },
              "formulaSources": [
                {
                  "label": "Module 5: Viscous damping",
                  "note": "Definitions of $c_c=2\\sqrt{km}$ and $\\zeta=c/c_c$, and the condition for oscillatory motion."
                },
                {
                  "label": "Midterm 1 2023 paper",
                  "note": "Mass, damping, and stiffness data in question 1(a)."
                }
              ],
              "id": "gmd23u1q1-s1"
            },
            {
              "title": "Calculate the damped period",
              "content": "Substitute the damping ratio into the damped frequency:\n\n$$\\omega_d=\\omega_n\\sqrt{1-\\zeta^2}=4\\sqrt{1-0.125^2}=3.96863\\,\\text{rad/s}.$$\n\nOne full phase cycle contains $2\\pi$ radians. Thus,\n\n$$\\boxed{T_d=\\frac{2\\pi}{\\omega_d}=1.58321\\,\\text{s}}.$$\n\nThe result is slightly longer than $T_n=1.57080\\,\\text{s}$, as expected from damping.",
              "hint": "Convert phase speed into the time for one cycle.",
              "rationale": {
                "whyThisMethod": "Convert phase speed into the time for one cycle."
              },
              "formulaSources": [
                {
                  "label": "Module 5: Viscous damping",
                  "note": "The formulas $\\omega_d=\\omega_n\\sqrt{1-\\zeta^2}$ and $T_d=2\\pi/\\omega_d$."
                }
              ],
              "id": "gmd23u1q1-s2"
            },
            {
              "title": "Use static equilibrium",
              "content": "When the mass is at rest, the spring force supports its weight:\n\n$$k\\Delta=mg\\quad\\Rightarrow\\quad \\frac{k}{m}=\\frac{g}{\\Delta}.$$\n\nSubstitute this into the definition of natural frequency to obtain\n\n$$\\boxed{\\omega_n=\\sqrt{\\frac{k}{m}}=\\sqrt{\\frac{g}{\\Delta}}}.$$\n\nThis relation uses the **static deflection due to weight**, not the vibration amplitude. The unit of $g/\\Delta$ is $\\text{s}^{-2}$.",
              "hint": "Static equilibrium links the ratio k/m to a quantity we can measure.",
              "rationale": {
                "whyThisMethod": "Static equilibrium links the ratio k/m to a quantity we can measure.",
                "commonPitfall": "Do not use the initial amplitude as the static deflection."
              },
              "formulaSources": [
                {
                  "label": "Module 2: Free vibration",
                  "note": "Static equilibrium of a vertical spring and the relation between frequency and static deflection."
                }
              ],
              "id": "gmd23u1q1-s3"
            },
            {
              "title": "Include the energy loss",
              "content": "In an undamped system, $E=T+V$ stays constant. With viscous damping, the damper removes energy at a rate of $c\\dot x^2$:\n\n$$E=\\tfrac12m\\dot x^2+\\tfrac12kx^2,\\qquad \\frac{dE}{dt}=-c\\dot x^2.$$\n\nThis balance gives\n\n$$\\dot x\\,(m\\ddot x+c\\dot x+kx)=0.$$\n\nThe equation of motion remains $m\\ddot x+c\\dot x+kx=0$. The power balance holds throughout the motion; do not divide by $\\dot x$ at a turning point.\n\nThe assumption that fails is **constant mechanical energy**, not every method based on energy. Lagrange's equation with the dissipation function $\\mathcal D=\\tfrac12c\\dot x^2$ is also valid.",
              "hint": "Distinguish energy conservation from an energy balance that includes losses.",
              "rationale": {
                "whyThisMethod": "Distinguish energy conservation from an energy balance that includes losses.",
                "commonPitfall": "Saying that energy methods cannot be used at all makes the claim too broad."
              },
              "formulaSources": [
                {
                  "label": "Module 3: Energy method",
                  "note": "Kinetic energy, spring energy, and the time derivative of energy."
                },
                {
                  "label": "Module 5: Viscous damping",
                  "note": "Derived from the force $-c\\dot x$: the damper power is $-c\\dot x^2$. The dissipation function in the solution rewrites this force; it is not a formula quoted from the module."
                }
              ],
              "id": "gmd23u1q1-s4"
            }
          ],
          "finalAnswer": "$$\\boxed{T_d=1.58321\\,\\text{s},\\qquad \\omega_n=\\sqrt{g/\\Delta}}$$ Mechanical energy decreases while damping acts: $\\dot E=-c\\dot x^2$. We must include the energy loss.",
          "takeaway": "First identify the frequency in question, the meaning of the deflection, and whether mechanical energy stays constant.",
          "simulation": {
            "title": "Viscous free vibration",
            "caption": "Sample values for exploration; the drawing follows the system layout. FBD arrows show reference directions, not force magnitudes.",
            "params": [
              {
                "label": "Initial displacement",
                "key": "amplitude"
              },
              {
                "label": "Damping ratio ζ",
                "key": "zeta"
              }
            ]
          }
        },
        "2025-uts1-q3": {
          "title": "Added mass and helical spring dimensions",
          "source": "Midterm 1 2025 · Problem 3 · 25%",
          "exam": {
            "term": "Midterm 1"
          },
          "statement": "**(a)** In the dynamic method, students measure the period $T$ with a stopwatch after giving an initial displacement. Explain the effect of adding mass.\n\n**(b)** The question gives the formula $k=Gd^4/(8n_aD^3)$. Choose a tool to measure $d$, explain how to find $D$, and state whether the number of active coils $n_a$ must always be an integer.",
          "given": [
            "$k=Gd^4/(8n_aD^3)$; $G$ is the shear modulus, $d$ the wire diameter, $D$ the mean coil diameter, and $n_a$ the number of active coils.",
            "The formula in the question refers to JIS B 2704-1:2018."
          ],
          "asked": "The relation between mass and period; how to measure wire and coil diameters; the meaning of active coils.",
          "assumptions": [
            "The spring stays within its linear range, and adding mass does not change its stiffness.",
            "Vibrations are small, damping is weak, and the added mass attaches rigidly to the load.",
            "Use the spring formula with the definitions in the question. It does not establish a standard certification procedure."
          ],
          "sourceNotes": [
            "In the coil formula, d is the diameter of the wire cross section, while D is the mean coil diameter. The two diameters describe different quantities. [MW Components](https://www.mwcomponents.com/spring-faqs) explains the relations among wire diameter, inside diameter, outside diameter, and mean diameter.",
            "The number of active coils depends on the part of the wire that can deform freely. Its value can be fractional because the active length can cover part of a turn. This solution does not quote details of JIS procedures that the course sources do not provide."
          ],
          "steps": [
            {
              "title": "Relate the period to the moving mass",
              "content": "For a spring with fixed stiffness, a larger mass takes longer to complete one cycle. The free vibration equation gives:\n\n$$\\omega_n=\\sqrt{\\frac{k}{m_{\\mathrm{ef}}}},\\qquad T_n=2\\pi\\sqrt{\\frac{m_{\\mathrm{ef}}}{k}}.$$\n\nIf the effective mass increases fourfold, the period doubles. **Effective mass** includes the load, any support that moves with it, and the spring's mass contribution when needed. Adding mass does not automatically change $k$ while the spring remains linear.",
              "rationale": {
                "whyThisMethod": "The relation between period and effective mass separates the effect of an added load from a change in the spring. The square root shows how much the period changes, as well as the direction of the change.",
                "commonPitfall": "You cannot assume fixed stiffness in this relation if the added load takes the spring outside its linear range."
              },
              "checkpoint": {
                "prompt": "With k fixed, how does T change when the effective mass increases fourfold?",
                "options": [
                  {
                    "label": "T doubles.",
                    "feedback": "The period is proportional to the square root of mass.",
                    "id": "2025-uts1-q3-mass-a"
                  },
                  {
                    "label": "T increases fourfold.",
                    "feedback": "The relation follows a square root, not a straight line.",
                    "id": "2025-uts1-q3-mass-1"
                  },
                  {
                    "label": "T halves.",
                    "feedback": "Frequency decreases, so the period increases.",
                    "id": "2025-uts1-q3-mass-2"
                  }
                ]
              },
              "formulaSources": [
                {
                  "label": "Module 2: Free vibration",
                  "note": "The relation among period squared, mass, and stiffness in the mass-spring model."
                },
                {
                  "label": "Module 3: Energy method",
                  "note": "The effective mass correction for a uniform spring; include the hanger mass too if it moves with the load."
                }
              ],
              "id": "2025-uts1-q3-s1"
            },
            {
              "title": "Time several cycles at once",
              "content": "To reduce the effect of reaction time, measure the total time $t_N$ over $N$ cycles, then calculate $T=t_N/N$. Start and stop at the same position and in the same direction of motion.\n\nWhen comparing several masses, plot:\n\n$$T^2=\\frac{4\\pi^2}{k}m_{\\mathrm{ef}}.$$\n\nThe slope of $T^2$ against mass is $4\\pi^2/k$. Keep the initial displacement small; do not compress the spring until its coils touch. If damping is not weak, measure $T_d=2\\pi/(\\omega_n\\sqrt{1-\\zeta^2})$ and apply a damping correction.",
              "rationale": {
                "whyThisMethod": "Timing many cycles spreads the reaction time error over more periods.",
                "commonPitfall": "Travel from one extreme to the opposite extreme covers only half a cycle."
              },
              "formulaSources": [
                {
                  "label": "Module 2: Free vibration",
                  "note": "Derived into a method for measuring the period over several cycles and a linear relation between period squared and mass."
                },
                {
                  "label": "Module 5: Viscous damping",
                  "note": "Correct for the damped frequency if damping is not small. The measurement sequence is general advice, not a quote from the lab manual."
                }
              ],
              "id": "2025-uts1-q3-s2"
            },
            {
              "title": "Measure d on the wire",
              "content": "Choose an **outside micrometer** with a range and precision suited to the wire diameter. Measure the wire cross section at several locations and in several directions. Use a consistent measuring force so you do not compress the wire too much.\n\nWire diameter matters because $k\\propto d^4$. For small errors, the contribution from diameter error is approximately:\n\n$$\\frac{\\Delta k}{k}\\approx4\\frac{\\Delta d}{d}.$$\n\nAs a made-up example, an error of $1\\%$ in $d$ gives about $4\\%$ error in the predicted $k$ if other quantities stay fixed. Calipers can work if their precision is sufficient, but a micrometer usually suits small wire better.",
              "rationale": {
                "whyThisMethod": "Wire diameter appears to the fourth power in the stiffness formula. Its measurement therefore needs more care than reading the outside coil size.",
                "commonPitfall": "A precise tool is not enough if the measuring force compresses the wire or you measure at only one point."
              },
              "hint": "Notice the fourth power of d before choosing a measuring tool.",
              "formulaSources": [
                {
                  "label": "Midterm 1 2025 paper",
                  "note": "Question 3 gives the stiffness formula for a helical spring. The relative sensitivity $\\Delta k/k\\approx4\\Delta d/d$ follows by differentiating the factor $d^4$."
                },
                {
                  "label": "MW Components: Spring FAQs",
                  "note": "The section “What are the common terms used to describe springs?” defines d as the wire diameter. The tool choice and repeated measurements are measurement advice."
                }
              ],
              "id": "2025-uts1-q3-s3"
            },
            {
              "title": "Find the mean coil diameter",
              "content": "Measure the outside diameter $D_o$ with calipers, then subtract one wire diameter:\n\n$$D=D_o-d.$$\n\nIf you also measure the inside diameter $D_i$, you can use $D=D_i+d$ or $D=(D_o+D_i)/2$. All three methods apply to a coil with a uniform round wire cross section.\n\nThe diameter $D$ follows the wire centerline. Using the outside diameter directly in the formula makes the denominator too large, so the predicted stiffness is too small.",
              "rationale": {
                "whyThisMethod": "The spring formula uses the torsional lever arm measured at the coil centerline.",
                "commonPitfall": "d measures the wire thickness; D measures the coil width at the wire centerline."
              },
              "formulaSources": [
                {
                  "label": "MW Components: Spring FAQs",
                  "note": "The spring terminology section gives the inside diameter $ID=D-d$ and outside diameter $OD=D+d$. Rearranging these two equations gives the mean diameter relations."
                }
              ],
              "id": "2025-uts1-q3-s4"
            },
            {
              "title": "Identify the coils that deform",
              "content": "The number of active coils $n_a$ counts the part of the helix that deforms as the spring works. End coils in contact with a support may not be fully active.\n\nThe value $n_a$ **need not be an integer**. The active part may end partway through a turn, and end contact affects the active wire length. Check the end shape and which parts can actually deform freely. Do not subtract two coils from the total without checking the end type.\n\nIf the active path spans a known total angle $\\psi_a$, the geometric estimate is $n_a=\\psi_a/(2\\pi)$. Tests may give a different effective value if the support conditions change.",
              "rationale": {
                "whyThisMethod": "Stiffness depends on the length of wire under torsion, not just the number of visible turns.",
                "commonPitfall": "Counting every visible coil as active ignores the restrained end sections."
              },
              "formulaSources": [
                {
                  "label": "MW Components: Spring FAQs",
                  "note": "The spring terminology section distinguishes active and total coils; total = active + 2 applies to the closed ends stated in the source."
                },
                {
                  "label": "Midterm 1 2025 paper",
                  "note": "Question 3 asks whether the number of active coils can be fractional. The explanation based on a partial active turn follows from geometry; it is not a rule quoted from a spring standard."
                }
              ],
              "id": "2025-uts1-q3-s5"
            }
          ],
          "finalAnswer": "$$\\boxed{T\\propto\\sqrt{m_{\\mathrm{ef}}}\\quad(k\\ \\text{fixed}),\\qquad D=D_o-d=D_i+d.}$$\n\nMeasure $d$ with a suitable outside micrometer. Find $n_a$ from the active part of the coil; its value can be fractional.",
          "takeaway": "Even with a formula provided, you still need clear definitions and suitable measurements.",
          "simulation": {
            "title": "Mass-spring test model and free-body diagram",
            "caption": "Example model for the mass-spring method; the parameters are not exam data. Displacement x is positive downward from static equilibrium. The FBD distinguishes weight, total spring force, and inertia force.",
            "params": [
              {
                "label": "Initial displacement",
                "key": "amplitude"
              }
            ]
          }
        },
        "gmd-basics-practice": {
          "title": "Practice: choose the model before calculating",
          "tags": [
            "model selection",
            "initial conditions"
          ],
          "intro": "These original exercises help you justify your choice of model. Start with a short decision, correct one flawed step, then write a full analysis. Reference: [Module 2: Undamped 1-DOF Vibration, pp. 10 to 17](https://drive.google.com/file/d/12aIDHkwa0stnL1DKju9xZoJHmwZGR8RG/view).",
          "questions": [
            {
              "prompt": "The mass on a linear spring doubles while the spring stays the same. Which prediction is correct before you calculate?",
              "explanation": "The frequency ratio is $\\sqrt{k/(2m)}/\\sqrt{k/m}=1/\\sqrt2$.",
              "options": [
                {
                  "label": "$\\omega_n$ halves.",
                  "feedback": "Frequency depends on the inverse square root of mass, not directly on its inverse.",
                  "id": "gmd-basics-pr-q1-o1"
                },
                {
                  "label": "$\\omega_n$ becomes $1/\\sqrt2$ times its original value.",
                  "feedback": "Correct. More mass makes the response slower according to the square root of k/m.",
                  "id": "gmd-basics-pr-q1-o2"
                },
                {
                  "label": "$\\omega_n$ becomes $\\sqrt2$ times its original value.",
                  "feedback": "Adding inertia does not speed up oscillation when stiffness stays fixed.",
                  "id": "gmd-basics-pr-q1-o3"
                }
              ],
              "id": "gmd-basics-pr-q1"
            },
            {
              "prompt": "The mass starts exactly at equilibrium, $x_0=0$, with $v_0>0$. Which response satisfies both initial conditions?",
              "explanation": "Substitute t = 0 into the function and its derivative. This check is more reliable than recalling a sine or cosine form.",
              "options": [
                {
                  "label": "$x=(v_0/\\omega_n)\\sin\\omega_nt$",
                  "feedback": "Correct. At zero, displacement is zero and its derivative is v0.",
                  "id": "gmd-basics-pr-q2-o1"
                },
                {
                  "label": "$x=v_0\\cos\\omega_nt$",
                  "feedback": "The coefficient has the wrong units, and the initial displacement is not zero.",
                  "id": "gmd-basics-pr-q2-o2"
                },
                {
                  "label": "$x=(v_0/\\omega_n)\\cos\\omega_nt$",
                  "feedback": "The initial displacement is nonzero and the initial velocity is zero.",
                  "id": "gmd-basics-pr-q2-o3"
                }
              ],
              "id": "gmd-basics-pr-q2"
            },
            {
              "prompt": "Weight disappears from the vertical spring equation when we move the origin to equilibrium. Can you also remove gravity from a pendulum equation?",
              "explanation": "The vertical spring removes a constant force term. A pendulum has a moment $-mgL\\sin\\theta$ that changes with angle.",
              "options": [
                {
                  "label": "Yes, gravity has no effect on any motion about equilibrium.",
                  "feedback": "Gravity supplies the restoring moment for a pendulum.",
                  "id": "gmd-basics-pr-q3-o1"
                },
                {
                  "label": "Yes, if the pendulum mass is known.",
                  "feedback": "Knowing the mass does not change gravity's role in the moment.",
                  "id": "gmd-basics-pr-q3-o2"
                },
                {
                  "label": "No; check how the moment due to weight changes with angle.",
                  "feedback": "Correct. The moment due to weight depends on the pendulum angle.",
                  "id": "gmd-basics-pr-q3-o3"
                }
              ],
              "id": "gmd-basics-pr-q3"
            }
          ],
          "guidedTasks": [
            {
              "title": "Check the coordinate origin",
              "prompt": "A classmate measures displacement x from static equilibrium but still includes weight as a constant force.",
              "workSample": "They write the equation $m\\ddot x+kx=mg$ and conclude that $x=0$ is not an equilibrium position in their model.",
              "question": {
                "prompt": "Which correction keeps the definition of x?",
                "explanation": "Write the coordinate from the unstretched length as $y=\\Delta+x$. After substitution, the right side becomes $mg-k\\Delta=0$.",
                "options": [
                  {
                    "label": "Use $m\\ddot x+kx=0$ because $k\\Delta=mg$ already holds.",
                    "feedback": "Correct. The reference position already includes the static deflection.",
                    "id": "gmd-basics-guided-q-o1"
                  },
                  {
                    "label": "Remove the mass m.",
                    "feedback": "Mass still provides inertia. The static forces are what cancel.",
                    "id": "gmd-basics-guided-q-o2"
                  },
                  {
                    "label": "Replace mg with −mg.",
                    "feedback": "Changing the sign does not fix the mismatch in the coordinate origin.",
                    "id": "gmd-basics-guided-q-o3"
                  }
                ]
              },
              "id": "gmd-basics-guided"
            }
          ],
          "essayTasks": [
            {
              "title": "Explain the response before giving the result",
              "prompt": "A mass $2\\,\\text{kg}$ hangs from a linear spring $200\\,\\text{N/m}$. Pull it down $20\\,\\text{mm}$ from static equilibrium, then release it with zero initial velocity. Ignore damping. Define the coordinate and write the D’Alembert balance, find the response and period, then explain whether doubling the initial pull changes the period. Give reasons as well as calculations.",
              "sections": [
                "Known and find",
                "Assumptions and model",
                "Analysis",
                "Results and checks"
              ],
              "hints": [
                "Separate the static equilibrium position from the dynamic displacement.",
                "Choose downward as positive; use $k\\Delta=mg$ to cancel the constant forces.",
                "Form $m\\ddot x+kx=0$, apply both initial conditions, then check whether the period depends on amplitude."
              ],
              "rubric": [
                {
                  "label": "Coordinate and model",
                  "fullCredit": "Defines x from static equilibrium, chooses a positive direction, and states the linear undamped assumptions.",
                  "commonPartialError": "Measures x from equilibrium but still leaves mg in the equation.",
                  "id": "gmd-basics-essay-rubric-1"
                },
                {
                  "label": "Balance and response",
                  "fullCredit": "Writes a D’Alembert balance equivalent to mẍ + kx = 0 and satisfies both initial conditions.",
                  "commonPartialError": "Matches only the initial displacement without checking velocity.",
                  "id": "gmd-basics-essay-rubric-2"
                },
                {
                  "label": "Frequency and units",
                  "fullCredit": "Calculates ωn, the period, and the response with correct units.",
                  "commonPartialError": "Treats rad/s as Hz or forgets to convert mm.",
                  "id": "gmd-basics-essay-rubric-3"
                },
                {
                  "label": "Meaning and limits",
                  "fullCredit": "Explains that changing amplitude leaves the period fixed only within the linear model.",
                  "commonPartialError": "Claims the result also holds for a nonlinear spring.",
                  "id": "gmd-basics-essay-rubric-4"
                }
              ],
              "verifiedOutline": "Choose $x$ positive downward from equilibrium. The dynamic spring force $-kx$ and inertia force $-m\\ddot x$ give $-kx-m\\ddot x=0$. With $\\omega_n=\\sqrt{200/2}=10\\,\\text{rad/s}$, the response is $x(t)=0{,}020\\cos(10t)\\,\\text{m}$. We obtain $T_n=2\\pi/10=0{,}6283\\,\\text{s}$. Check $x(0)=0{,}020$ and $\\dot x(0)=0$. Doubling the initial pull doubles the amplitude with the same period as long as the spring remains linear.",
              "id": "gmd-basics-essay"
            }
          ]
        }
      }
    },
    "gmd-energy": {
      "title": "Energy and equivalent parameters",
      "items": {
        "gmd-energy-material": {
          "title": "Connect the motion through energy",
          "tags": [
            "energy",
            "equivalent",
            "rolling",
            "torsion"
          ],
          "examHook": {
            "prompt": "In problems with bars, pulleys, and rolling balls, each component moves at a different speed. Why can we not just add all their masses?",
            "targetOutcome": "You can express all motion through one coordinate, then find consistent equivalent mass, stiffness, and damping."
          },
          "keyFormula": {
            "label": "Frequency from energy in one coordinate",
            "note": "For an angular coordinate, the inertia coefficient has units of kg m² and the stiffness has units of N m/rad."
          },
          "body": "Energy helps when reaction forces are hard to find. We first write the motion relations, then add the kinetic and potential energies. **Equivalent parameters** describe the same system using one chosen coordinate. Their values need not equal the sum of the physical masses.\n\n### Example: a rolling solid cylinder\n\nThis learning example uses a cylinder with $m=2\\,\\text{kg}$, $R=0{,}10\\,\\text{m}$, and a spring $k=300\\,\\text{N/m}$ attached to its center. The cylinder rolls without slipping on a flat surface.\n\n1. We choose the center displacement $x$. The no-slip constraint gives $\\dot\\theta=\\dot x/R$.\n2. Kinetic energy includes translation **and** rotation: $T=\\frac12m\\dot x^2+\\frac12J_G(\\dot x/R)^2$. For a solid cylinder, $J_G=\\frac12mR^2=0{,}010\\,\\text{kg m}^2$.\n3. Therefore, $m_{\\rm eq}=m+J_G/R^2=3\\,\\text{kg}$. The spring moves by $x$, so $k_{\\rm eq}=300\\,\\text{N/m}$.\n\n$$\\boxed{\\omega_n=\\sqrt{300/3}=10\\,\\text{rad/s}}$$\n\nIf we ignore rotation, we calculate a frequency that is too high. Do not replace the cylinder with a ball without changing its moment of inertia. A solid ball uses $J_G=\\frac25mR^2$.\n\n### Source correction note\n\nSome slides write the shaft's polar second moment of area with an exponent of $d^2$. For a solid circular cross section, the correct form is $J_p=\\pi d^4/32$, with units of m⁴. Check the units in $k_\\theta=GJ_p/L$: the result is N m, consistent with torsional stiffness per radian.\n\nReferences: [Module 3: Energy Method, pp. 2 to 23](https://drive.google.com/file/d/1L8yBv3L7Ca5GPIIIhzT__BxlH7ndnXBb/view); [Module 4: Equivalent Spring Constants and Mass, pp. 2 to 6](https://drive.google.com/file/d/1lEqh-Lhc9yuLiAywEngW67aAwJ4hg8xW/view).",
          "microUnits": [
            {
              "title": "Write the constraints before adding the energies",
              "intuition": "One independent coordinate constrains the positions of the other components. Motion ratios enter as squares because energy contains squared speeds and deformations.",
              "formal": "If $x_i=a_iq$ and $\\theta_j=b_jq$, $$m_{\\rm eq}=\\sum_i m_i a_i^2+\\sum_j J_jb_j^2,\\qquad k_{\\rm eq}=\\sum_i k_i s_i^2.$$ The coefficient $s_i$ comes from the spring deformation $\\delta_i=s_iq$. If $q$ is a length, $b_j$ has units of 1/m.",
              "validityBounds": "Motion ratios must match the geometry near equilibrium. For a spring connecting two bodies, use the difference between its end displacements.",
              "decisionCheck": {
                "prompt": "A mass moves twice as far as coordinate q. What is its contribution to the equivalent mass?",
                "explanation": "We equate energies, rather than just transfer a mass label.",
                "options": [
                  {
                    "label": "$2m$",
                    "feedback": "The speed does double, but kinetic energy contains the square of the speed.",
                    "id": "gmd-energy-u1-q-o1"
                  },
                  {
                    "label": "$4m$",
                    "feedback": "Correct. $T=\\tfrac12m(2\\dot q)^2=\\tfrac12(4m)\\dot q^2$.",
                    "id": "gmd-energy-u1-q-o2"
                  },
                  {
                    "label": "$m/4$",
                    "feedback": "This ratio applies when the mass moves half of q, rather than twice q.",
                    "id": "gmd-energy-u1-q-o3"
                  }
                ]
              },
              "id": "gmd-energy-u1"
            },
            {
              "title": "Choose a series, parallel, or lever relation",
              "intuition": "Parallel springs undergo the same change in length. Series springs carry the same force if the joint between them has no mass. For a lever, use the displacement ratio.",
              "formal": "Parallel: $k_{\\rm eq}=k_1+k_2$. Series: $1/k_{\\rm eq}=1/k_1+1/k_2$. A spring on an arm $a$, expressed through an angular coordinate, gives $U=\\frac12k(a\\theta)^2$, so $k_\\theta=ka^2$. At a point with $x=b\\theta$, its contribution is $k_x=k(a/b)^2$.",
              "validityBounds": "Do not decide between series and parallel from the drawing alone. Check the force and deformation relations; a joint with mass can add a degree of freedom.",
              "decisionCheck": {
                "prompt": "The spring stays the same, but its attachment point on the lever moves from a to 2a. How does the angular stiffness change?",
                "explanation": "The energy relation directly shows the square of the spring's lever arm.",
                "options": [
                  {
                    "label": "It doubles.",
                    "feedback": "The force doubles, and the moment arm also doubles.",
                    "id": "gmd-energy-u2-q-o1"
                  },
                  {
                    "label": "It stays the same because the spring is unchanged.",
                    "feedback": "The physical spring stiffness stays the same, but the angular stiffness changes.",
                    "id": "gmd-energy-u2-q-o2"
                  },
                  {
                    "label": "It quadruples.",
                    "feedback": "Correct. $k_\\theta=k(2a)^2=4ka^2$.",
                    "id": "gmd-energy-u2-q-o3"
                  }
                ]
              },
              "id": "gmd-energy-u2"
            },
            {
              "title": "Use energy while accounting for energy loss",
              "intuition": "Without damping or external force, kinetic energy becomes potential energy and then changes back. With damping, mechanical energy decreases, so we cannot treat it as constant.",
              "formal": "For a conservative model: $\\frac{d}{dt}(T+U)=0$. From $T=\\frac12m_{\\rm eq}\\dot q^2$ and $U=\\frac12k_{\\rm eq}q^2$, we obtain $m_{\\rm eq}\\ddot q+k_{\\rm eq}q=0$. With a viscous damper, the power loss is $c_{\\rm eq}\\dot q^2$, and $c_{\\rm eq}=\\sum c_i s_i^2$.",
              "validityBounds": "Equating maximum energies requires a suitable conservative free-motion model. With forcing and damping, include the work and power entering or leaving the system.",
              "decisionCheck": {
                "prompt": "A system has a damper. Someone assumes that T + U stays constant throughout the motion. What should you correct?",
                "explanation": "The power balance becomes $\\frac{d}{dt}(T+U)=F\\dot q-c_{\\rm eq}\\dot q^2$.",
                "options": [
                  {
                    "label": "Account for the energy lost through the damper.",
                    "feedback": "Correct. The damper converts mechanical energy into heat.",
                    "id": "gmd-energy-u3-q-o1"
                  },
                  {
                    "label": "Remove all kinetic energy.",
                    "feedback": "A moving mass still has kinetic energy.",
                    "id": "gmd-energy-u3-q-o2"
                  },
                  {
                    "label": "Replace k with c in the potential energy.",
                    "feedback": "A damper does not store elastic energy as a spring does.",
                    "id": "gmd-energy-u3-q-o3"
                  }
                ]
              },
              "id": "gmd-energy-u3"
            },
            {
              "title": "Distinguish mass moment of inertia from second moment of area",
              "intuition": "In torsional vibration, the disk stores kinetic energy through its mass moment of inertia. The shaft provides stiffness through its material properties and cross-sectional shape. These quantities use similar symbols, but their units differ.",
              "formal": "$$k_\\theta=\\frac{GJ_p}{L},\\quad J_p=\\frac{\\pi d^4}{32},\\quad \\omega_n=\\sqrt{\\frac{k_\\theta}{J_O}}.$$ The shear modulus $G$ has units of Pa, length $L$ and diameter $d$ use meters, $J_p$ uses m⁴, and $J_O$ uses kg m². For a hollow shaft, $J_p=\\pi(d_o^4-d_i^4)/32$.",
              "validityBounds": "This shaft formula assumes linear elastic torsion of a circular cross section. Do not put Jp in place of JO in the kinetic energy.",
              "decisionCheck": {
                "prompt": "A solid shaft's diameter doubles; its material, length, and disk stay the same. What happens to the torsional frequency?",
                "explanation": "$J_p\\propto d^4$ and $\\omega_n\\propto\\sqrt{J_p}$. With $J_O$ unchanged, $\\omega_n\\propto d^2$.",
                "options": [
                  {
                    "label": "It doubles.",
                    "feedback": "Shaft stiffness varies with the fourth power of diameter.",
                    "id": "gmd-energy-u4-q-o1"
                  },
                  {
                    "label": "It quadruples.",
                    "feedback": "Correct. The stiffness becomes 16 times as large, so the square root of the stiffness ratio becomes four.",
                    "id": "gmd-energy-u4-q-o2"
                  },
                  {
                    "label": "It becomes 16 times as large.",
                    "feedback": "Frequency is proportional to the square root of stiffness, rather than to stiffness itself.",
                    "id": "gmd-energy-u4-q-o3"
                  }
                ]
              },
              "id": "gmd-energy-u4"
            }
          ],
          "derivations": [
            {
              "title": "Why does one-third of the spring mass contribute?",
              "content": "For a uniform spring of mass $m_s$ and length $L$, assume that speed rises linearly from zero at the fixed end to $\\dot x$ at the moving end. An element at position $y$ has $v(y)=(y/L)\\dot x$ and $dm=(m_s/L)dy$. Therefore, $T_s=\\int_0^L\\frac12(y\\dot x/L)^2(m_s/L)dy=\\frac16m_s\\dot x^2$. With an end mass $m$, we obtain $m_{\\rm eq}=m+m_s/3$. The factor 1/3 depends on this linear motion pattern; it is not a rule for every spring with mass.",
              "id": "gmd-energy-spring-mass"
            }
          ],
          "checkpoints": [
            "I write the motion ratios before calculating equivalent parameters.",
            "I include rotational energy when a body rolls.",
            "I distinguish polar second moment of area from mass moment of inertia."
          ],
          "simulation": {
            "title": "Rolling sphere and bell crank",
            "caption": "Sample values for exploration; the drawing follows the system layout. FBD arrows show reference directions, not force magnitudes.",
            "params": [
              {
                "label": "Initial angle",
                "key": "amplitude"
              },
              {
                "label": "Damping ratio ζ",
                "key": "zeta"
              }
            ]
          }
        },
        "gmd-2023-uts1-2": {
          "title": "Rolling sphere and bell-crank lever",
          "source": "Midterm 1 2023 · Problem 2",
          "exam": {
            "term": "Midterm 1"
          },
          "statement": "A ball of mass $m_1$ and inertia $J_1$ rolls without slipping. A spring $k_1$ connects to the ball's center. A cable from the top of the ball pulls the upper end of a bell crank, which has inertia $J_0$ about $O$. The vertical arm has length $l_1$, and the horizontal arm has length $l_2$; a spring $k_2$ acts at the right end. Use the upward displacement of the right end, $x$, to find the equation of motion, equivalent mass, and equivalent stiffness.",
          "given": [
            "Ball: $m_1,J_1,r$; lever: $J_0,l_1,l_2$; spring: $k_1,k_2$.",
            "The cable appears tangent to the top of the ball in the source figure."
          ],
          "asked": "(a) The equation of motion in $x$. (b) $m_{\\mathrm{eq}}$ and $k_{\\mathrm{eq}}$.",
          "assumptions": [
            "The lever angle is small; the cable stays taut, does not stretch, and does not slip at the top of the ball.",
            "The ball rolls without slipping on the floor.",
            "We ignore the lever's gravitational stiffness. The source gives only the lever's inertia, without its mass or center-of-mass position."
          ],
          "sourceNotes": [
            "The diagram shows the cable at the top of the ball. With no slip at the contact, the cable moves twice as far as the ball's center.",
            "The accompanying handwritten solution uses equal cable and ball-center displacements. That factor does not match a cable tangent to the top without slipping.",
            "If the problem instead intends a cable attached to the ball's center, use the alternative result in the final step."
          ],
          "steps": [
            {
              "title": "Relate the lever and ball motion",
              "content": "Take $\\theta$ as positive counterclockwise. The right end rises by $x=l_2\\theta$; the upper end moves left by $l_1\\theta$.\n\nLet $u$ denote the leftward displacement of the ball's center. For a rolling ball, the velocity at the top combines the center's motion and the motion due to rotation:\n\n$$v_{\\mathrm{top}}=\\dot u+r\\dot\\varphi=2\\dot u,\\qquad \\dot\\varphi=\\frac{\\dot u}{r}.$$\n\nSince the cable does not slip,\n\n$$2u=l_1\\theta,\\quad \\boxed{u=\\frac{l_1}{2l_2}x},\\quad \\varphi=\\frac{u}{r}.$$\n\nThis factor of two affects the mass and stiffness expressed at the lever end.",
              "hint": "Find the motion relations before expressing the mass and springs through the same coordinate.",
              "rationale": {
                "whyThisMethod": "Find the motion relations before expressing the mass and springs through the same coordinate.",
                "commonPitfall": "Equating the cable motion with the ball-center motion misses the rotational motion at the top."
              },
              "checkpoint": {
                "prompt": "If the ball's center moves by u, how far does the cable at the top move?",
                "options": [
                  {
                    "label": "$2u$",
                    "feedback": "Correct. Translation and rotation produce velocities in the same direction at the top of the ball.",
                    "id": "a"
                  },
                  {
                    "label": "$u$",
                    "feedback": "Translation and rotation produce velocities in the same direction at the top of the ball.",
                    "id": "b"
                  }
                ]
              },
              "formulaSources": [
                {
                  "label": "Midterm 1 2023 paper",
                  "note": "Geometry of problem 2: the cable at the top of the ball and the lever arms. The factor of two assumes a cable tangent to the ball without slipping."
                },
                {
                  "label": "Module 5: Viscous damping",
                  "note": "Derived from the rolling constraint $u=r\\phi$: the top point moves by $u+r\\phi=2u$."
                },
                {
                  "label": "Module 3: Energy method",
                  "note": "The small-displacement relation between a point on the lever and its distance from the pivot."
                }
              ],
              "id": "gmd23u1q2-s1"
            },
            {
              "title": "Draw the force diagrams and write the balances",
              "content": "On the ball, draw cable tension $T$ at the top, spring force $k_1u$ at the center, static friction $f$ at the bottom, weight, and normal force. Add the inertia force $-m_1\\ddot u$ and inertia couple $-J_1\\ddot\\varphi$.\n\nTaking leftward horizontal forces and counterclockwise rotation as positive:\n\n$$-T-k_1u+f-m_1\\ddot u=0,$$\n$$-Tr-fr-J_1\\ddot\\varphi=0.$$\n\nCombine both balances using $\\ddot\\varphi=\\ddot u/r$:\n\n$$\\left(m_1+\\frac{J_1}{r^2}\\right)\\ddot u+k_1u+2T=0.$$\n\nOn the lever, the tension produces a moment $Tl_1$; the spring and inertia oppose it:\n\n$$Tl_1-k_2xl_2-J_0\\ddot\\theta=0.$$\n\nStatic friction maintains the rolling constraint; do not add energy loss from this ideal friction.",
              "hint": "D'Alembert's balance shows the real forces and inertia on each body.",
              "rationale": {
                "whyThisMethod": "D'Alembert's balance shows the real forces and inertia on each body.",
                "commonPitfall": "Cable tension acts at radius r and produces a moment on the ball."
              },
              "formulaSources": [
                {
                  "label": "Module 1: Introduction",
                  "note": "Newton's force and moment balances; D'Alembert inertia terms take signs opposite to the acceleration."
                },
                {
                  "label": "Midterm 1 2023 paper",
                  "note": "The locations of the cable, spring, ball-contact, and lever-pivot forces come from the figure in problem 2."
                }
              ],
              "id": "gmd23u1q2-s2"
            },
            {
              "title": "Calculate the kinetic energy",
              "content": "Now check the result through energy. The ball has translational and rotational energy; the lever has rotational energy.\n\n$$T=\\frac12m_1\\dot u^2+\\frac12J_1\\left(\\frac{\\dot u}{r}\\right)^2+\\frac12J_0\\left(\\frac{\\dot x}{l_2}\\right)^2.$$\n\nSubstitute $u=l_1x/(2l_2)$, then collect the factor $\\tfrac12\\dot x^2$:\n\n$$T=\\frac12\\left[\\frac{J_0}{l_2^2}+\\left(m_1+\\frac{J_1}{r^2}\\right)\\frac{l_1^2}{4l_2^2}\\right]\\dot x^2.$$\n\nThe coefficient in parentheses is the equivalent mass for $x$, with units of kg.",
              "hint": "Energy expresses each body's inertia through one coordinate without requiring us to solve for the contact forces.",
              "rationale": {
                "whyThisMethod": "Energy expresses each body's inertia through one coordinate without requiring us to solve for the contact forces."
              },
              "formulaSources": [
                {
                  "label": "Module 3: Energy method",
                  "note": "Derived by adding translational and rotational energy, then expressing all terms through one coordinate."
                },
                {
                  "label": "Midterm 1 2023 paper",
                  "note": "The ball inertia and motion ratios follow the model in problem 2; velocity ratios enter as squares."
                }
              ],
              "id": "gmd23u1q2-s3"
            },
            {
              "title": "Calculate the spring energy and equation",
              "content": "The first spring changes length by $u$, while the second changes length by $x$:\n\n$$V=\\frac12k_1u^2+\\frac12k_2x^2=\\frac12\\left(k_2+\\frac{k_1l_1^2}{4l_2^2}\\right)x^2.$$\n\nLagrange's equation, $\\frac{d}{dt}(\\partial T/\\partial\\dot x)+\\partial V/\\partial x=0$, gives\n\n$$\\boxed{m_{\\mathrm{eq}}\\ddot x+k_{\\mathrm{eq}}x=0}.$$\n\nWe obtain the same result after eliminating $T$ from the two body balances. Both coefficients are positive for positive physical parameters.",
              "hint": "Spring energy depends on the attachment-point displacement; that displacement is not automatically x for every spring.",
              "rationale": {
                "whyThisMethod": "Spring energy depends on the attachment-point displacement; that displacement is not automatically x for every spring."
              },
              "formulaSources": [
                {
                  "label": "Module 3: Energy method",
                  "note": "Spring energy and the equation of motion from the derivative of total energy."
                },
                {
                  "label": "Module 4: Equivalent systems",
                  "note": "Derived using squared displacement ratios to obtain equivalent stiffness and mass."
                }
              ],
              "id": "gmd23u1q2-s4"
            },
            {
              "title": "Check the cable interpretation and model limits",
              "content": "For a cable tangent to the top without slipping:\n\n$$\\boxed{\\begin{aligned}m_{\\mathrm{eq}}&=\\frac{J_0}{l_2^2}+\\frac{l_1^2}{4l_2^2}\\left(m_1+\\frac{J_1}{r^2}\\right),\\\\k_{\\mathrm{eq}}&=k_2+\\frac{k_1l_1^2}{4l_2^2}.\\end{aligned}}$$\n\nIf the cable actually connects to the ball's center, the motion relation becomes $u=l_1x/l_2$. Under that interpretation, both factors $1/4$ become $1$.\n\nWe need the lever's mass and center-of-mass position to calculate its gravitational effect. The inertia $J_0$ alone is not enough.",
              "hint": "State the geometry interpretation and required data so that the result does not imply more certainty than the source provides.",
              "rationale": {
                "whyThisMethod": "State the geometry interpretation and required data so that the result does not imply more certainty than the source provides."
              },
              "formulaSources": [
                {
                  "label": "Midterm 1 2023 paper",
                  "note": "Comparison of two interpretations of the cable attachment. The problem figure supports the upper-cable interpretation; the source does not state the center-cable alternative."
                },
                {
                  "label": "Module 3: Energy method",
                  "note": "Derived again using the motion ratios for each interpretation. This result is not a copy of the answer key."
                }
              ],
              "id": "gmd23u1q2-s5"
            }
          ],
          "finalAnswer": "$$\\boxed{\\left[\\frac{J_0}{l_2^2}+\\frac{l_1^2}{4l_2^2}\\left(m_1+\\frac{J_1}{r^2}\\right)\\right]\\ddot x+\\left[k_2+\\frac{k_1l_1^2}{4l_2^2}\\right]x=0}$$ This result assumes a tangential cable without slipping and ignores the lever's gravitational stiffness.",
          "takeaway": "Check the cable attachment point. The ball's center and top point move differently even though they belong to the same body.",
          "simulation": {
            "title": "Rolling sphere and bell crank",
            "caption": "Sample values for exploration; the drawing follows the system layout. FBD arrows show reference directions, not force magnitudes.",
            "params": [
              {
                "label": "Initial angle",
                "key": "amplitude"
              }
            ]
          }
        },
        "2025-uts1-q1": {
          "title": "Rack, two gears, and a centrally supported rod",
          "source": "Midterm 1 2025 · Problem 1 · 30%",
          "exam": {
            "term": "Midterm 1"
          },
          "tags": [
            "energy",
            "equivalent mass",
            "gears"
          ],
          "statement": "A rack of mass $m_1$ moves vertically and meshes with **two** identical gears. Each gear has radius $r$ and moment of inertia $J_{ro}$. The rack connects to the left end of a uniform bar of mass $m_2$ and length $2\\ell$. The bar pivots at its midpoint $O$. A spring $k$ restrains the rack, and another spring $k$ restrains the right end of the bar. Use the rack displacement $x$ from equilibrium.\n\n**(a)** Derive the equation of motion. **(b)** Find the equivalent mass and stiffness. **(c)** Find the natural frequency.",
          "given": [
            "Rack mass $m_1$; two gears, each with $(r,J_{ro})$.",
            "A bar of length $2\\ell$, mass $m_2$, and $J_O=m_2\\ell^2/3$.",
            "Two springs, each with stiffness $k$."
          ],
          "asked": "The equation in $x$, $m_{\\mathrm{eq}}$, $k_{\\mathrm{eq}}$, together with $\\omega_n$ and $f_n$.",
          "assumptions": [
            "The bar is rigid; angles are small; the gears do not slip on the rack.",
            "The support O stays fixed at the bar's center of mass. The gear shafts are fixed and frictionless.",
            "Coordinate x measures displacement from static equilibrium. Weight and initial spring deformation already balance.",
            "Jro in the figure applies to each gear; the figure shows two gears."
          ],
          "sourceNotes": [
            "The text mentions one gear, but the figure shows two gears labeled Jro. This solution follows the two gears in the figure. If Jro denotes their combined inertia, replace 2Jro with Jro."
          ],
          "simulation": {
            "title": "Rack, two gears and bar",
            "caption": "Sample values for exploration; the drawing follows the system layout. FBD arrows show reference directions, not force magnitudes.",
            "params": [
              {
                "label": "Initial displacement",
                "key": "amplitude"
              }
            ]
          },
          "steps": [
            {
              "title": "Express all motion through x",
              "content": "Take $x$ as positive upward. The left end of the bar rises by $x$, while the right end falls by $x$. For the bar angle $\\phi$, the magnitudes satisfy $|\\phi|=|x|/\\ell$. The gears turn in opposite directions, but their angular speeds have the same magnitude.\n\n$$y_{\\mathrm{left}}=x,\\qquad y_{\\mathrm{right}}=-x,\\qquad |\\dot\\phi|=\\frac{|\\dot x|}{\\ell},\\qquad |\\dot\\theta_{1,2}|=\\frac{|\\dot x|}{r}.$$\n\nWe need only **one degree of freedom**: one independent coordinate that determines all motion.",
              "hint": "Start with the motion of the bar ends relative to the middle support.",
              "rationale": {
                "whyThisMethod": "The motion relations determine how much each mass and spring contributes to coordinate x.",
                "commonPitfall": "The two gears turn in opposite directions, but we still add their kinetic energies."
              },
              "formulaSources": [
                {
                  "label": "Midterm 1 2025 paper",
                  "note": "The two gears, rack, bar length, and directions of motion in problem 1."
                },
                {
                  "label": "Module 3: Energy method",
                  "note": "Derived from the no-slip gear constraint and the small-displacement relation for a point on a lever."
                }
              ],
              "id": "2025-uts1-q1-s1"
            },
            {
              "title": "Draw the inertia forces and couples",
              "content": "Isolate the rack, each gear, and the bar. On the rack, show spring force $-kx$, gear-contact forces, the bar-joint force, and inertia force $-m_1\\ddot x$. On each gear, the contact force produces torque; add the inertia couple $-J_{ro}\\ddot\\theta_i$. On the bar, show the joint force, pin reactions, right-hand spring force, and couple $-J_O\\ddot\\phi$.\n\nD'Alembert's balance uses $\\sum F_{\\mathrm{real}}-ma=0$ and $\\sum M_{\\mathrm{real}}-J\\alpha=0$. After expressing every contribution through coordinate $x$, the internal contact forces cancel. The equivalent inertia force becomes:\n\n$$-\\left(m_1+\\frac{2J_{ro}}{r^2}+\\frac{J_O}{\\ell^2}\\right)\\ddot x.$$\n\nThe diagram shows separate bodies so that both gear contributions remain clear.",
              "rationale": {
                "whyThisMethod": "Inertia forces and couples let us write the dynamic balance with zero on the right-hand side.",
                "whyNotAlternative": "Adding only the physical masses ignores the rotational energy of the gears and bar."
              },
              "formulaSources": [
                {
                  "label": "Module 1: Introduction",
                  "note": "Force and moment balances, with inertia forces and moments separate from real forces."
                },
                {
                  "label": "Midterm 1 2025 paper",
                  "note": "The contact forces, joints, and supports follow the figure in problem 1."
                }
              ],
              "id": "2025-uts1-q1-s2"
            },
            {
              "title": "Add the kinetic energies",
              "content": "The rack has translational energy. Both gears and the bar have rotational energy. Substitute the velocity relations from the first step:\n\n$$\\begin{aligned}T&=\\frac12m_1\\dot x^2+2\\left[\\frac12J_{ro}\\left(\\frac{\\dot x}{r}\\right)^2\\right]+\\frac12J_O\\left(\\frac{\\dot x}{\\ell}\\right)^2\\\\&=\\frac12\\left(m_1+\\frac{2J_{ro}}{r^2}+\\frac{m_2}{3}\\right)\\dot x^2.\\end{aligned}$$\n\nThe coefficient of $\\dot x^2/2$ is the equivalent mass. The bar contributes $m_2/3$, rather than $m_2$, because its speed varies along its length.",
              "rationale": {
                "whyThisMethod": "The rack's translational energy and the rotational energies of both gears and the bar involve different speeds. Expressing all terms through the rack velocity gives one equivalent mass that includes all inertia.",
                "whyNotAlternative": "Adding physical masses does not account for gears that rotate about fixed centers."
              },
              "checkpoint": {
                "prompt": "Two gears turn in opposite directions. How do we calculate their energy?",
                "options": [
                  {
                    "label": "Add both rotational energies.",
                    "feedback": "Energy contains squared speeds, so opposite direction signs do not cancel.",
                    "id": "2025-uts1-q1-energy-a"
                  },
                  {
                    "label": "Subtract the two gear energies.",
                    "feedback": "Opposite directions do not make kinetic energy negative.",
                    "id": "2025-uts1-q1-energy-1"
                  },
                  {
                    "label": "Ignore both because their centers are stationary.",
                    "feedback": "A stationary center does not remove rotational energy.",
                    "id": "2025-uts1-q1-energy-2"
                  }
                ]
              },
              "formulaSources": [
                {
                  "label": "Module 3: Energy method",
                  "note": "Derived by adding the energies of each gear, the rack mass, and the bar, then expressing all velocities through one coordinate."
                },
                {
                  "label": "Midterm 1 2025 paper",
                  "note": "The two-gear count, individual gear inertia, and full bar length come from problem 1."
                }
              ],
              "id": "2025-uts1-q1-s3"
            },
            {
              "title": "Add the spring energies",
              "content": "Each spring changes length by $|x|$. Although one end moves upward and the other downward, both spring energies remain positive.\n\n$$V=\\frac12kx^2+\\frac12k(-x)^2=\\frac12(2k)x^2.$$\n\nTherefore, $k_{\\mathrm{eq}}=2k$. Both springs act through motion that the constraints already link. We do not use the series-spring rule because there is no freely moving joint between them.",
              "rationale": {
                "whyThisMethod": "Spring energy directly accounts for the change in length and the lever-arm ratio.",
                "commonPitfall": "Squaring removes the minus sign from the right-end displacement; the stiffness does not become zero."
              },
              "formulaSources": [
                {
                  "label": "Module 3: Energy method",
                  "note": "Each spring's energy uses the displacement of its attachment point."
                },
                {
                  "label": "Module 4: Equivalent systems",
                  "note": "Derived by adding the energies of two springs with equal displacement magnitudes."
                }
              ],
              "id": "2025-uts1-q1-s4"
            },
            {
              "title": "Write the equation and frequency",
              "content": "For undamped free vibration, $d(T+V)/dt=0$. Differentiating the energy gives the same equation as D'Alembert's balance:\n\n$$-m_{\\mathrm{eq}}\\ddot x-k_{\\mathrm{eq}}x=0\\quad\\Longleftrightarrow\\quad\\left(m_1+\\frac{2J_{ro}}{r^2}+\\frac{m_2}{3}\\right)\\ddot x+2kx=0.$$\n\nCompare this equation with $\\ddot x+\\omega_n^2x=0$. We obtain $\\omega_n=\\sqrt{k_{\\mathrm{eq}}/m_{\\mathrm{eq}}}$ and $f_n=\\omega_n/(2\\pi)$.",
              "rationale": {
                "whyThisMethod": "Without damping or dynamic external forces, the total energy change must be zero. Differentiating the energy gives the same equation of motion in coordinate x as the force balance.",
                "commonPitfall": "Frequency comes from the stiffness-to-inertia ratio, rather than the coefficient of x before dividing the equation by the equivalent mass."
              },
              "hint": "Divide the equation by the equivalent mass before identifying the frequency.",
              "formulaSources": [
                {
                  "label": "Module 3: Energy method",
                  "note": "The time derivative of total energy gives the equation of motion."
                },
                {
                  "label": "Module 2: Free vibration",
                  "note": "Natural frequency and period from equivalent mass and stiffness."
                }
              ],
              "id": "2025-uts1-q1-s5"
            },
            {
              "title": "Check units and limits",
              "content": "The units of $J_{ro}/r^2$ are $\\mathrm{kg\\,m^2}/\\mathrm{m^2}=\\mathrm{kg}$, so we can add it to a mass. The units of $k/m$ are $\\mathrm{s^{-2}}$.\n\nIf gear inertia increases, the frequency decreases. If both gears and the bar are massless, the result becomes $\\omega_n=\\sqrt{2k/m_1}$. This limit matches two springs restraining the rack's motion.",
              "rationale": {
                "whyThisMethod": "Checking units tests the squared motion ratios. The massless-component limit tests whether we still account for both springs. Both checks can reveal errors that algebra alone may miss."
              },
              "formulaSources": [
                {
                  "label": "Module 3: Energy method",
                  "note": "The unit and inertia-limit checks follow from the energy-based equivalent-mass expression."
                },
                {
                  "label": "Module 2: Free vibration",
                  "note": "The model limit is compared with the mass-spring natural-frequency relation."
                }
              ],
              "id": "2025-uts1-q1-s6"
            }
          ],
          "finalAnswer": "$$\\boxed{\\begin{aligned}m_{\\mathrm{eq}}&=m_1+\\frac{2J_{ro}}{r^2}+\\frac{m_2}{3},& k_{\\mathrm{eq}}&=2k,\\\\m_{\\mathrm{eq}}\\ddot x+2kx&=0,&\\omega_n&=\\sqrt{\\frac{2k}{m_1+2J_{ro}/r^2+m_2/3}}\\ \\mathrm{rad/s}.\\end{aligned}}$$\n\nFrequency in Hz: $f_n=\\omega_n/(2\\pi)$.",
          "takeaway": "Choose one coordinate, then square the motion ratios when calculating equivalent mass and stiffness."
        },
        "gmd-energy-practice": {
          "title": "Practice: keep the coordinate consistent",
          "tags": [
            "energy",
            "motion ratio"
          ],
          "intro": "This original exercise focuses on motion relations and energy. References: [Module 3: Energy Method, pp. 4 to 23](https://drive.google.com/file/d/1L8yBv3L7Ca5GPIIIhzT__BxlH7ndnXBb/view); [Module 4: Equivalent Spring Constants and Mass, pp. 2 to 5](https://drive.google.com/file/d/1lEqh-Lhc9yuLiAywEngW67aAwJ4hg8xW/view).",
          "questions": [
            {
              "prompt": "A damper changes length by $\\delta=3q$. What is the damping coefficient for coordinate q?",
              "explanation": "Damping transforms by equating power, just as mass transforms by equating kinetic energy.",
              "options": [
                {
                  "label": "$3c$",
                  "feedback": "Damping power contains the square of relative velocity, so one factor of three is not enough.",
                  "id": "gmd-energy-pr-q1-o1"
                },
                {
                  "label": "$c/9$",
                  "feedback": "This ratio applies if the damper moves by one-third of q.",
                  "id": "gmd-energy-pr-q1-o2"
                },
                {
                  "label": "$9c$",
                  "feedback": "Correct. $c\\dot\\delta^2=c(3\\dot q)^2=9c\\dot q^2$.",
                  "id": "gmd-energy-pr-q1-o3"
                }
              ],
              "id": "gmd-energy-pr-q1"
            },
            {
              "prompt": "Two springs sit one after the other, but the joint between them has mass and can move freely. What should you check?",
              "explanation": "The constraints and joint inertia determine whether we can reduce the system to one spring.",
              "options": [
                {
                  "label": "Whether the joint mass adds a degree of freedom.",
                  "feedback": "Correct. The spring forces need not be equal when the joint with mass accelerates.",
                  "id": "gmd-energy-pr-q2-o1"
                },
                {
                  "label": "Use the series formula immediately because the drawing is long.",
                  "feedback": "The simple series formula assumes a joint with no inertia or a suitable motion relation.",
                  "id": "gmd-energy-pr-q2-o2"
                },
                {
                  "label": "Add the stiffnesses immediately.",
                  "feedback": "Adding stiffnesses requires deformations consistent with a parallel arrangement; the drawing alone is not enough.",
                  "id": "gmd-energy-pr-q2-o3"
                }
              ],
              "id": "gmd-energy-pr-q2"
            },
            {
              "prompt": "You change the coordinate from $q$ to $p=2q$. Both energy coefficients in p become one-quarter as large. What happens to the frequency?",
              "explanation": "$\\sqrt{(k_{\\rm eq}/4)/(m_{\\rm eq}/4)}=\\sqrt{k_{\\rm eq}/m_{\\rm eq}}$.",
              "options": [
                {
                  "label": "It becomes one-quarter as large.",
                  "feedback": "Frequency depends on the stiffness-to-inertia ratio.",
                  "id": "gmd-energy-pr-q3-o1"
                },
                {
                  "label": "It stays the same.",
                  "feedback": "Correct. The two factors of one-quarter cancel in the ratio.",
                  "id": "gmd-energy-pr-q3-o2"
                },
                {
                  "label": "It doubles.",
                  "feedback": "Changing the coordinate's name and scale does not change the system's physical motion.",
                  "id": "gmd-energy-pr-q3-o3"
                }
              ],
              "id": "gmd-energy-pr-q3"
            }
          ],
          "guidedTasks": [
            {
              "title": "Complete the rotational energy",
              "prompt": "A cylinder moves without slipping. We want to express all its energy through the center displacement x.",
              "workSample": "$T=\\frac12m\\dot x^2+\\frac12J_G\\dot\\theta^2$ and $x=R\\theta$. The next step: $T=\\frac12[\\ldots]\\dot x^2$.",
              "question": {
                "prompt": "Which coefficient fills the blank?",
                "explanation": "Substitution gives $T=\\frac12m\\dot x^2+\\frac12(J_G/R^2)\\dot x^2$.",
                "options": [
                  {
                    "label": "$m+J_GR^2$",
                    "feedback": "The second term does not have the units of mass.",
                    "id": "gmd-energy-guided-q-o1"
                  },
                  {
                    "label": "$m+J_G/R$",
                    "feedback": "One factor of R is still missing because energy contains squared velocity.",
                    "id": "gmd-energy-guided-q-o2"
                  },
                  {
                    "label": "$m+J_G/R^2$",
                    "feedback": "Correct. Use θ̇ = ẋ/R before squaring.",
                    "id": "gmd-energy-guided-q-o3"
                  }
                ]
              },
              "id": "gmd-energy-guided"
            }
          ],
          "essayTasks": [
            {
              "title": "Compare two rolling bodies",
              "prompt": "A solid ball and a solid cylinder each have mass $2\\,\\text{kg}$ and radius $0{,}10\\,\\text{m}$. Each connects to a spring $300\\,\\text{N/m}$ at its center and rolls without slipping on a flat surface. Predict which body oscillates faster, then prove your prediction through energy. Use $J_{\\rm bola}=\\frac25mR^2$ and $J_{\\rm silinder}=\\frac12mR^2$. Explain why static friction does not automatically dissipate energy.",
              "sections": [
                "Known and find",
                "Assumptions and model",
                "Analysis",
                "Results and checks"
              ],
              "hints": [
                "Compare kinetic energies at the same center speed.",
                "Use $\\dot\\theta=\\dot x/R$ and include both translational and rotational energy.",
                "Find $m_{\\rm eq}=m+J/R^2$, then compare $\\sqrt{k/m_{\\rm eq}}$ and discuss the no-slip condition."
              ],
              "rubric": [
                {
                  "label": "Constraints and assumptions",
                  "fullCredit": "Defines x at the center and states the no-slip constraint, rigid flat surface, linear spring, and absence of energy loss.",
                  "commonPartialError": "Uses the no-slip constraint without stating its limits.",
                  "id": "gmd-energy-essay-rubric-1"
                },
                {
                  "label": "Complete energy expression",
                  "fullCredit": "Includes translation and rotation and obtains each equivalent mass.",
                  "commonPartialError": "Ignores rotation or mixes up the ball and cylinder moments of inertia.",
                  "id": "gmd-energy-essay-rubric-2"
                },
                {
                  "label": "Comparison and calculation",
                  "fullCredit": "Finds that the ball is slightly faster, with correct frequencies and units.",
                  "commonPartialError": "Concludes that both are the same just because the masses and springs are identical.",
                  "id": "gmd-energy-essay-rubric-3"
                },
                {
                  "label": "The role of friction",
                  "fullCredit": "Explains that static friction at an ideal no-slip contact does no work at the contact point.",
                  "commonPartialError": "Treats all friction as the energy loss due to sliding Coulomb friction.",
                  "id": "gmd-energy-essay-rubric-4"
                }
              ],
              "verifiedOutline": "At the same center speed, the ball stores less rotational energy. With $m_{\\rm eq}=m+J/R^2$, the ball gives $m_{\\rm eq}=2{,}8\\,\\text{kg}$ and the cylinder gives $3{,}0\\,\\text{kg}$. Their frequencies are $\\omega_{\\rm bola}=\\sqrt{300/2{,}8}=10{,}35\\,\\text{rad/s}$ and $\\omega_{\\rm silinder}=10{,}00\\,\\text{rad/s}$. Therefore, the ball oscillates slightly faster. At an ideal no-slip contact, the contact point is instantaneously stationary relative to the surface, so static friction does not dissipate mechanical energy. Real rolling resistance lies outside these assumptions.",
              "id": "gmd-energy-essay"
            }
          ]
        }
      }
    },
    "gmd-viscous": {
      "title": "Viscous damping and identification",
      "items": {
        "gmd-viscous-material": {
          "title": "Identify damping from the response shape",
          "tags": [
            "damping",
            "logarithmic decrement",
            "identification"
          ],
          "examHook": {
            "prompt": "A vibration record shows peaks getting smaller. How can you find stiffness and damping without measuring the damper force directly?",
            "targetOutcome": "You can choose the response type, apply initial conditions, and turn periods and peak ratios into system parameters."
          },
          "keyFormula": {
            "label": "Parameters for viscously damped free vibration",
            "note": "Damped frequency and logarithmic decrement apply to oscillating free responses with a damping ratio between zero and one."
          },
          "body": "A viscous damper exerts a force that opposes the **relative velocity** of its two ends. In the linear model, the force magnitude is proportional to that velocity. We need to distinguish the undamped natural frequency, $\\omega_n$, from the oscillation frequency we actually observe, $\\omega_d$.\n\n### Example from Module 5\n\nThe system has $m=1\\,\\text{kg}$, $k=400\\,\\text{N/m}$, and $c=30\\,\\text{N s/m}$.\n\n1. We calculate $\\omega_n=\\sqrt{400/1}=20\\,\\text{rad/s}$.\n2. Its critical damping is $c_c=2\\sqrt{400(1)}=40\\,\\text{N s/m}$, so $\\zeta=30/40=0{,}75$.\n3. Because $\\zeta<1$, the system still oscillates: $\\omega_d=20\\sqrt{1-0{,}75^2}$.\n\n$$\\boxed{\\omega_d=13{,}23\\,\\text{rad/s},\\qquad T_d=0{,}4750\\,\\text{s}}$$\n\nThe period we measure in the record is $T_d$, not directly $2\\pi/\\omega_n$. The difference is large in this example because the damping is not small.\n\nFor an example with same-direction peaks in ratio $x_1/x_2=2$, $\\delta=\\ln2$ gives $\\zeta=0{,}10965$. We use the exact form so we don't assume that all damping is small.\n\nReferences: [Module 5: Viscous Damping, pages 2 to 15](https://drive.google.com/file/d/18_PrRHUoJm04oBGxYVvw0wBYMlD0pMiS/view); [Module 6-1: Logarithmic Decrement, pages 3 to 6](https://drive.google.com/file/d/1ojNmQ6-xNWr7m8RE7lvDWELI9k3WVcW4/view).",
          "microUnits": [
            {
              "title": "Identify the response type before finding a frequency",
              "intuition": "Small damping reduces amplitude while still allowing oscillation. Sufficiently large damping makes the system return without repeated back-and-forth motion.",
              "formal": "The characteristic roots are $s_{1,2}=\\omega_n(-\\zeta\\pm\\sqrt{\\zeta^2-1})$. If $0<\\zeta<1$, the response oscillates. If $\\zeta=1$, it is critically damped. If $\\zeta>1$, the overdamped response uses two real exponentials. $c_c=2m\\omega_n$ denotes critical damping.",
              "validityBounds": "For $\\zeta\\ge1$, don't report an imaginary root as a real oscillation frequency. The value $\\omega_n$ remains useful as a system parameter.",
              "decisionCheck": {
                "prompt": "You obtain $\\zeta=1{,}25$. What does $\\omega_n\\sqrt{1-\\zeta^2}$ mean?",
                "explanation": "The model is still valid, but we must choose the solution form that matches ζ.",
                "options": [
                  {
                    "label": "A negative oscillation frequency.",
                    "feedback": "Taking the square root of a negative number does not give a real frequency.",
                    "id": "gmd-viscous-u1-q-o1"
                  },
                  {
                    "label": "The system has no mass or stiffness.",
                    "feedback": "Mass and stiffness remain; the response form changes.",
                    "id": "gmd-viscous-u1-q-o2"
                  },
                  {
                    "label": "The ωd formula for an oscillating response does not apply.",
                    "feedback": "Correct. Use two real roots to write the overdamped response.",
                    "id": "gmd-viscous-u1-q-o3"
                  }
                ]
              },
              "id": "gmd-viscous-u1"
            },
            {
              "title": "Apply both initial conditions",
              "intuition": "The exponential sets the decay rate. Sine and cosine set the motion within that envelope. When differentiating the response, we need to differentiate both factors.",
              "formal": "For $0\\le\\zeta<1$: $$x(t)=e^{-\\zeta\\omega_n t}\\left[x_0\\cos\\omega_dt+\\frac{v_0+\\zeta\\omega_nx_0}{\\omega_d}\\sin\\omega_dt\\right].$$ Displacement $x_0$ has units of m, velocity $v_0$ has units of m/s, and $t$ has units of seconds. The term $\\zeta\\omega_nx_0$ comes from differentiating the exponential.",
              "validityBounds": "Measure the coordinate from static equilibrium. Assume viscous damping and constant parameters. The external force is zero after release.",
              "decisionCheck": {
                "prompt": "We release the mass from $x_0>0$ with $v_0=0$. Can we always write $x=x_0e^{-\\zeta\\omega_nt}\\cos\\omega_dt$?",
                "explanation": "The proposed expression has derivative $-\\zeta\\omega_nx_0$ at zero, not zero.",
                "options": [
                  {
                    "label": "Yes, because cosine equals one at t = 0.",
                    "feedback": "The displacement condition fits, but the derivative gives the wrong initial velocity.",
                    "id": "gmd-viscous-u2-q-o1"
                  },
                  {
                    "label": "No; we need a sine term to satisfy the initial velocity.",
                    "feedback": "Correct. The sine term offsets the exponential's derivative at t = 0.",
                    "id": "gmd-viscous-u2-q-o2"
                  },
                  {
                    "label": "No; we must remove the exponential.",
                    "feedback": "The exponential represents decay due to damping.",
                    "id": "gmd-viscous-u2-q-o3"
                  }
                ]
              },
              "id": "gmd-viscous-u2"
            },
            {
              "title": "Measure same-direction peaks and count cycles",
              "intuition": "In free vibration with viscous damping, the ratio of successive same-direction peaks stays constant. Using several cycles reduces the effect of reading error at one peak.",
              "formal": "If $x_i$ and $x_{i+n}$ are the magnitudes of same-direction peaks separated by $n$ cycles, $$\\delta=\\frac1n\\ln\\frac{x_i}{x_{i+n}},\\qquad \\zeta=\\frac{\\delta}{\\sqrt{4\\pi^2+\\delta^2}}.$$ The damped period $T_d=(t_{i+n}-t_i)/n$ gives $\\omega_d=2\\pi/T_d$.",
              "validityBounds": "Use peaks in the same direction. A positive peak and the nearest negative peak are half a period apart. Avoid data that approach the noise level.",
              "decisionCheck": {
                "prompt": "The first and fourth same-direction peaks are 1.5 s apart. What period should you use?",
                "explanation": "Count the intervals between peaks, not the peak points.",
                "options": [
                  {
                    "label": "$0{,}50\\,\\text{s}$",
                    "feedback": "Correct. Three cycle intervals separate the first and fourth peaks.",
                    "id": "gmd-viscous-u3-q-o1"
                  },
                  {
                    "label": "$0{,}375\\,\\text{s}$",
                    "feedback": "Four peaks form only three time intervals.",
                    "id": "gmd-viscous-u3-q-o2"
                  },
                  {
                    "label": "$1{,}50\\,\\text{s}$",
                    "feedback": "This interval contains three periods, not one.",
                    "id": "gmd-viscous-u3-q-o3"
                  }
                ]
              },
              "id": "gmd-viscous-u3"
            },
            {
              "title": "Turn response data into system parameters",
              "intuition": "The period alone cannot separate stiffness and mass. With a known mass, we can use the period and damping to obtain k and c.",
              "formal": "The sequence is: $\\delta\\to\\zeta\\to\\omega_d\\to\\omega_n\\to(k,c)$. Use $$\\omega_n=\\frac{\\omega_d}{\\sqrt{1-\\zeta^2}},\\quad k=m\\omega_n^2,\\quad c=2m\\omega_n\\zeta.$$ For a lever system, $m$, $k$, and $c$ must all refer to the same coordinate.",
              "validityBounds": "Don't apply the peak-ratio method directly to Coulomb damping or a forced response that still receives energy from a driver.",
              "decisionCheck": {
                "prompt": "A graph gives the period and peak ratio, but the mass is unknown. What can you determine uniquely?",
                "explanation": "Dividing the equation by $m$ gives $\\ddot x+(c/m)\\dot x+(k/m)x=0$.",
                "options": [
                  {
                    "label": "The individual values of mass, k, and c.",
                    "feedback": "One response without a mass scale cannot separate all three absolute parameters.",
                    "id": "gmd-viscous-u4-q-o1"
                  },
                  {
                    "label": "Only the initial displacement.",
                    "feedback": "The period and decay still contain information about the dynamics.",
                    "id": "gmd-viscous-u4-q-o2"
                  },
                  {
                    "label": "$\\omega_n$, $\\zeta$, $k/m$, and $c/m$.",
                    "feedback": "Correct. We obtain parameter ratios without knowing the mass scale.",
                    "id": "gmd-viscous-u4-q-o3"
                  }
                ]
              },
              "id": "gmd-viscous-u4"
            }
          ],
          "derivations": [
            {
              "title": "A critically damped response does not use the ωd formula",
              "content": "When $\\zeta=1$, both roots equal $-\\omega_n$. The solution is $x=(A+Bt)e^{-\\omega_nt}$. The initial conditions give $A=x_0$ and $B=v_0+\\omega_nx_0$. Therefore, $x=[x_0+(v_0+\\omega_nx_0)t]e^{-\\omega_nt}$. This form stays finite even when $\\omega_d=0$; we do not divide by $\\omega_d$.",
              "id": "gmd-viscous-critical"
            }
          ],
          "checkpoints": [
            "I choose the solution form from ζ.",
            "I count the intervals between peaks correctly.",
            "I check the initial displacement and velocity."
          ],
          "simulation": {
            "title": "Viscous free vibration",
            "caption": "Sample values for exploration; the drawing follows the system layout. FBD arrows show reference directions, not force magnitudes.",
            "params": [
              {
                "label": "Initial displacement",
                "key": "amplitude"
              },
              {
                "label": "Damping ratio ζ",
                "key": "zeta"
              }
            ]
          }
        },
        "gmd-2023-uts1-3": {
          "title": "Pendulum with a spring and damper",
          "source": "Midterm 1 2023 · Problem 3",
          "exam": {
            "term": "Midterm 1"
          },
          "statement": "A pendulum has a point mass $m$ at distance $l$ from its hinge. Spring $k$ and damper $c$ attach at distance $a$. Derive the small-angle model, find its damping parameters, then calculate the fourth same-side peak after releasing the pendulum from $5^\\circ$.",
          "given": [
            "$m=1\\,\\text{kg},\\ l=1\\,\\text{m},\\ a=0.5\\,\\text{m},\\ k=24\\,\\text{N/m},\\ c=2\\,\\text{N s/m}$.",
            "$g=10\\,\\text{m/s}^2,\\ \\theta(0)=5^\\circ,\\ \\dot\\theta(0)=0$."
          ],
          "asked": "(a) The equation of motion. (b) $\\omega_n,c_c,\\zeta$. (c) The value of $\\omega_n,\\zeta,\\omega_d$. (d) $\\delta$. (e) $\\Theta_3$.",
          "assumptions": [
            "The bar is massless; treat mass m as a point mass at its end.",
            "Small angles, a linear spring, viscous damping, and displacement measured from equilibrium."
          ],
          "sourceNotes": [
            "The fourth peak means the fourth on the same side: Θ0, Θ1, Θ2, Θ3. If you count alternating-side extrema, adjacent extrema are only half a period apart."
          ],
          "steps": [
            {
              "title": "Draw the forces and moments about the hinge",
              "content": "When $\\theta>0$ points right, the spring attachment moves $a\\theta$ with velocity $a\\dot\\theta$. The spring force is $-ka\\theta$; the damping force is $-ca\\dot\\theta$. Weight gives restoring moment $-mgl\\theta$.\n\nAdd tangential inertia force $-ml\\ddot\\theta$ at the mass. The D'Alembert moment balance about the hinge is:\n\n$$-ka^2\\theta-ca^2\\dot\\theta-mgl\\theta-ml^2\\ddot\\theta=0.$$\n\nTherefore,\n\n$$\\boxed{ml^2\\ddot\\theta+ca^2\\dot\\theta+(ka^2+mgl)\\theta=0}.$$\n\nThe hinge reactions exert no moment about the hinge.",
              "hint": "Take moments about the hinge so the reaction forces drop out of the equation.",
              "rationale": {
                "whyThisMethod": "Take moments about the hinge so the reaction forces drop out of the equation.",
                "commonPitfall": "The factor a appears twice: once from displacement and once from the moment arm."
              },
              "formulaSources": [
                {
                  "label": "Midterm 1 2023 paper",
                  "note": "The mass, spring, and damper locations and the arm lengths in Problem 3."
                },
                {
                  "label": "Module 2: Free vibration",
                  "note": "The pendulum's moment balance, the small-angle approximation, and rotational stiffness from the spring and gravity."
                },
                {
                  "label": "Module 5: Viscous damping",
                  "note": "The viscous force is proportional to the attachment point's velocity."
                }
              ],
              "id": "gmd23u1q3-s1"
            },
            {
              "title": "Distinguish rotational and linear damping",
              "content": "Identify the three rotational coefficients:\n\n$$I=ml^2,\\quad C=ca^2,\\quad K=ka^2+mgl.$$\n\nThe rotational model parameters are\n\n$$\\omega_n=\\sqrt{\\frac{K}{I}},\\quad C_c=2\\sqrt{IK},\\quad \\zeta=\\frac{C}{C_c}.$$\n\nThe problem asks for the **linear** damper's critical coefficient. Because $C_c=c_ca^2$,\n\n$$\\boxed{c_c=\\frac{2\\sqrt{ml^2(ka^2+mgl)}}{a^2}},\\qquad \\zeta=\\frac{ca^2}{2\\sqrt{ml^2(ka^2+mgl)}}.$$\n\n$C_c$ has units of $\\text{N m s/rad}$; $c_c$ has units of $\\text{N s/m}$.",
              "hint": "Compare damping values that use the same coordinate and units.",
              "rationale": {
                "whyThisMethod": "Compare damping values that use the same coordinate and units.",
                "commonPitfall": "Don't label 8 N m s/rad as the linear critical-damping coefficient c_c."
              },
              "formulaSources": [
                {
                  "label": "Module 5: Viscous damping",
                  "note": "Derived by replacing translational mass, damping, and stiffness with their rotational coefficients; the force arm enters twice."
                }
              ],
              "id": "gmd23u1q3-s2"
            },
            {
              "title": "Substitute the values using the correct arms",
              "content": "We obtain $I=1$, $C=2(0.5)^2=0.5$, and $K=24(0.5)^2+1(10)(1)=16$ in the appropriate rotational units.\n\n$$\\omega_n=4\\,\\text{rad/s},\\quad C_c=8\\,\\text{N m s/rad},\\quad c_c=32\\,\\text{N s/m}.$$\n\n$$\\zeta=\\frac{0.5}{8}=0.0625,\\qquad \\omega_d=4\\sqrt{1-0.0625^2}=3.99218\\,\\text{rad/s}.$$\n\nBoth the spring and gravity restore the pendulum toward its downward position, so we add their stiffness terms.",
              "hint": "Gravity adds stiffness for a pendulum hanging below its hinge.",
              "rationale": {
                "whyThisMethod": "Gravity adds stiffness for a pendulum hanging below its hinge."
              },
              "formulaSources": [
                {
                  "label": "Module 5: Viscous damping",
                  "note": "The damping ratio and damped frequency from the equation-of-motion coefficients."
                },
                {
                  "label": "Midterm 1 2023 paper",
                  "note": "The mass, length, spring, and damper values from Problem 3. The solution states the gravitational acceleration it uses."
                }
              ],
              "id": "gmd23u1q3-s3"
            },
            {
              "title": "Measure the decay over one cycle",
              "content": "Same-side peaks are one damped period apart. Their ratio follows the **logarithmic decrement**:\n\n$$\\delta=\\ln\\frac{\\Theta_j}{\\Theta_{j+1}}=\\frac{2\\pi\\zeta}{\\sqrt{1-\\zeta^2}}=0.393468.$$\n\nEach cycle multiplies the amplitude by $e^{-\\delta}\\approx0.6747$. The value $\\delta$ is dimensionless.",
              "hint": "Choose peaks with the same phase to measure one full cycle.",
              "rationale": {
                "whyThisMethod": "Choose peaks with the same phase to measure one full cycle.",
                "commonPitfall": "A positive peak and a negative trough are half a cycle apart."
              },
              "formulaSources": [
                {
                  "label": "Module 6.1 - Logarithmic decrement",
                  "note": "The logarithmic decrement between successive same-direction peaks."
                }
              ],
              "id": "gmd23u1q3-s4"
            },
            {
              "title": "Calculate the fourth peak",
              "content": "The initial peak is $\\Theta_0=5^\\circ$. The fourth same-side peak is $\\Theta_3$, so three cycle intervals separate them:\n\n$$\\boxed{\\Theta_3=\\Theta_0e^{-3\\delta}=5e^{-3(0.393468)}=1.53577^\\circ}.$$\n\nZero initial velocity gives the response\n\n$$\\theta(t)=\\theta_0e^{-0.25t}\\left[\\cos(3.99218t)+\\frac{0.25}{3.99218}\\sin(3.99218t)\\right].$$\n\nAt $t=3(2\\pi/\\omega_d)$, the sine term is zero. This response directly checks the peak result.",
              "hint": "Count intervals, not peaks.",
              "rationale": {
                "whyThisMethod": "Count intervals, not peaks.",
                "commonPitfall": "Four peaks starting at index zero span three periods."
              },
              "formulaSources": [
                {
                  "label": "Module 6.1 - Logarithmic decrement",
                  "note": "Derived from peak decay: three periods separate the first and fourth peaks."
                },
                {
                  "label": "Midterm 1 2023 paper",
                  "note": "Problem 3 specifies the requested peak number."
                }
              ],
              "id": "gmd23u1q3-s5"
            }
          ],
          "finalAnswer": "$$\\boxed{\\begin{aligned}\\omega_n&=4\\,\\text{rad/s},&\\zeta&=0.0625,\\\\\\omega_d&=3.99218\\,\\text{rad/s},&c_c&=32\\,\\text{N s/m},\\\\\\delta&=0.393468,&\\Theta_3&=1.53577^\\circ.\\end{aligned}}$$",
          "takeaway": "The attachment arm converts linear damping to rotational damping through its length squared.",
          "simulation": {
            "title": "Pendulum with spring and damper",
            "caption": "FBD arrows show reference directions. The graph and motion use the same time; motion is magnified only for display.",
            "params": [
              {
                "label": "Initial angle",
                "key": "amplitude"
              }
            ]
          }
        },
        "gmd-2024-uts1-1": {
          "title": "Determine k and c from angular decay",
          "source": "Midterm 1 2024 · Problem 1",
          "exam": {
            "term": "Midterm 1"
          },
          "statement": "A cylinder with a fixed shaft has $J=1\\,\\text{kg m}^2$ and $r=0.3\\,\\text{m}$. A spring acts tangentially at the top; a damper acts tangentially at the bottom. The graph shows angular peaks $0.126$ at $0.23\\,\\text{s}$, $0.0461$ at $1.23\\,\\text{s}$, and $0.0168$ at $2.23\\,\\text{s}$. Use these data to find the damping, frequencies, $k$, and $c$.",
          "given": [
            "$J=1\\,\\text{kg m}^2,\\quad r=0.3\\,\\text{m}$.",
            "$(t,\\Theta)=(0.23,0.126),(1.23,0.0461),(2.23,0.0168)$, with time in s and angle in rad."
          ],
          "asked": "(a) The force diagram. (b) The damping ratio. (c) The undamped and damped natural frequencies. (d) Linear k and c.",
          "assumptions": [
            "The shaft stays fixed, and its friction is negligible; the tangential relation x=rθ applies.",
            "Free vibration with viscous damping; the graph's peaks are rounded readings."
          ],
          "sourceNotes": [
            "Use the first and third peaks to average decay over two cycles. Results from a single pair differ slightly because the graph values are rounded.",
            "The JPG photo has the same problem and data with a 35% weight, while the PDF gives 30%. The photo also asks for the equation of motion in part (a); this solution includes it."
          ],
          "steps": [
            {
              "title": "Convert tangential forces to moments",
              "content": "Take $\\theta$ as clockwise. The spring and damper both oppose motion: spring moment $-kr^2\\theta$, damping moment $-cr^2\\dot\\theta$. Add inertia couple $-J\\ddot\\theta$.\n\n$$-kr^2\\theta-cr^2\\dot\\theta-J\\ddot\\theta=0.$$\n\nThe rotational model is therefore\n\n$$\\boxed{J\\ddot\\theta+cr^2\\dot\\theta+kr^2\\theta=0}.$$\n\nWeight and the shaft reactions pass through the center, so they exert no moment about it.",
              "hint": "The radius enters when converting angle to tangential motion and when converting force to moment.",
              "rationale": {
                "whyThisMethod": "The radius enters when converting angle to tangential motion and when converting force to moment."
              },
              "formulaSources": [
                {
                  "label": "2024 Midterm 1",
                  "note": "The spring and damper attachment radii and the disk inertia in Problem 1."
                },
                {
                  "label": "Module 5: Viscous damping",
                  "note": "Derived from viscous force and the moment balance; each rotational coefficient contains the arm squared."
                }
              ],
              "id": "gmd24u1q1-s1"
            },
            {
              "title": "Read the period and peak decay",
              "content": "The three marked peaks lie on the same side. **Two** cycles separate the first and third peaks:\n\n$$T_d=\\frac{2.23-0.23}{2}=1.000\\,\\text{s},\\qquad\\omega_d=\\frac{2\\pi}{T_d}=6.28319\\,\\text{rad/s}.$$\n\n$$\\delta=\\frac12\\ln\\frac{0.126}{0.0168}=1.0074515.$$\n\nThe middle peak provides a check: $0.126e^{-\\delta}\\approx0.04601\\,\\text{rad}$, close to the graph value $0.0461\\,\\text{rad}$.",
              "hint": "Using peaks farther apart reduces the effect of rounding at one peak.",
              "rationale": {
                "whyThisMethod": "Using peaks farther apart reduces the effect of rounding at one peak.",
                "commonPitfall": "Don't treat three peaks as three periods."
              },
              "formulaSources": [
                {
                  "label": "2024 Midterm 1",
                  "note": "The peaks, time intervals, and cycle count in the record for Problem 1."
                },
                {
                  "label": "Module 6.1 - Logarithmic decrement",
                  "note": "Derived for several periods: divide the log peak ratio by the number of intervals between peaks."
                }
              ],
              "id": "gmd24u1q1-s2"
            },
            {
              "title": "Find the damping ratio and natural frequency",
              "content": "Invert the logarithmic-decrement relation:\n\n$$\\zeta=\\frac{\\delta}{\\sqrt{4\\pi^2+\\delta^2}}=0.158319.$$\n\nThe undamped natural frequency is higher than the measured frequency:\n\n$$\\omega_n=\\frac{\\omega_d}{\\sqrt{1-\\zeta^2}}=6.36344\\,\\text{rad/s}.$$\n\nThe value $\\zeta<1$ agrees with the graph, which repeatedly crosses equilibrium.",
              "hint": "The graph directly gives the damped frequency; we need a correction to obtain the natural frequency.",
              "rationale": {
                "whyThisMethod": "The graph directly gives the damped frequency; we need a correction to obtain the natural frequency."
              },
              "formulaSources": [
                {
                  "label": "Module 6.1 - Logarithmic decrement",
                  "note": "Inverting the logarithmic-decrement formula to obtain the damping ratio."
                },
                {
                  "label": "Module 5: Viscous damping",
                  "note": "The damped period and the relation between damped and natural frequencies."
                }
              ],
              "id": "gmd24u1q1-s3"
            },
            {
              "title": "Convert the coefficients back to the spring and damper",
              "content": "The rotational model gives $K=J\\omega_n^2$ and $C=2\\zeta J\\omega_n$. Because $K=kr^2$ and $C=cr^2$,\n\n$$\\boxed{k=\\frac{J\\omega_n^2}{r^2}=449.926\\,\\text{N/m}}.$$\n\n$$\\boxed{c=\\frac{2\\zeta J\\omega_n}{r^2}=22.3878\\,\\text{N s/m}}.$$\n\nCheck the units: $J\\omega_n^2/r^2$ gives kg/s², equivalent to N/m. Keep the radius when converting rotational results back to linear elements.",
              "hint": "The question asks for k and c of the linear elements, not rotational stiffness and damping.",
              "rationale": {
                "whyThisMethod": "The question asks for k and c of the linear elements, not rotational stiffness and damping."
              },
              "formulaSources": [
                {
                  "label": "Module 5: Viscous damping",
                  "note": "Derived by recovering the rotational coefficients, then dividing them by the attachment radius squared."
                },
                {
                  "label": "2024 Midterm 1",
                  "note": "The disk inertia and radius in the figure for Problem 1."
                }
              ],
              "id": "gmd24u1q1-s4"
            }
          ],
          "finalAnswer": "$$\\boxed{\\begin{aligned}\\zeta&\\approx0.158319,\\quad \\omega_d\\approx6.28319\\,\\text{rad/s},\\\\\\omega_n&\\approx6.36344\\,\\text{rad/s},\\\\k&\\approx449.926\\,\\text{N/m},\\quad c\\approx22.3878\\,\\text{N s/m}.\\end{aligned}}$$",
          "takeaway": "Use three steps: read the graph, identify the rotational model, then convert the results to spring and damper parameters.",
          "simulation": {
            "title": "Disk with tangential spring and damper",
            "caption": "FBD arrows show reference directions. The graph and motion use the same time; motion is magnified only for display.",
            "params": [
              {
                "label": "Initial angle",
                "key": "amplitude"
              }
            ]
          }
        },
        "gmd-2024-uts1-2": {
          "title": "Upright rod, stability, and overdamping",
          "source": "Midterm 1 2024 · Problem 2",
          "exam": {
            "term": "Midterm 1"
          },
          "statement": "A uniform upright bar of length $L$ has a hinge at $O$, a distance $L/4$ from its lower end. Spring $k$ and damper $c$ act at the upper end; spring $2k$ acts at the lower end. Center of mass $G$ lies $L/4$ above the hinge. Find the equation of motion, stability, damping ratio, and response from $\\theta(0)=0.1\\,\\text{rad}$ with zero initial velocity.",
          "given": [
            "$m=3\\,\\text{kg},\\ c=3\\,\\text{N s/m},\\ k=5\\,\\text{N/m},\\ L=4\\,\\text{m}$.",
            "$J_G=mL^2/12$; distance $OG=L/4$.",
            "The numerical values use $g=9.81\\,\\text{m/s}^2$ because the source does not specify g."
          ],
          "asked": "(a) The free-body diagram. (b) The equation of motion. (c-i) Stability. (c-ii) The damping ratio. (c-iii) The time response.",
          "assumptions": [
            "Small angles from the upright position; a rigid, uniform bar.",
            "Linear springs and a viscous damper; no hinge friction."
          ],
          "sourceNotes": [
            "Using g=9.81 gives overdamping close to critical damping. With g=10, the classification stays the same, but the numbers change.",
            "The JPG photo assigns the problem 40%, while the PDF assigns 45%. The system layout, data, and physical questions are the same."
          ],
          "steps": [
            {
              "title": "Find the direction of the gravity moment",
              "content": "Take $\\theta$ as positive when the upper end moves right. Both springs oppose displacement; the damper opposes velocity. However, the center of mass lies **above the hinge**. When the bar tilts, weight increases that tilt.\n\nThe upper spring moment is $-k(3L/4)^2\\theta$; the lower spring moment is $-2k(L/4)^2\\theta$; the damping moment is $-c(3L/4)^2\\dot\\theta$; the weight moment is $+mg(L/4)\\theta$.\n\nAdd inertia couple $-J_O\\ddot\\theta$. All these moments sum to zero.",
              "hint": "The center of mass's position relative to the hinge determines whether gravity restores the bar or moves it farther away.",
              "rationale": {
                "whyThisMethod": "The center of mass's position relative to the hinge determines whether gravity restores the bar or moves it farther away.",
                "commonPitfall": "Using the gravity sign for a hanging pendulum gives too much stiffness."
              },
              "checkpoint": {
                "prompt": "What does gravity do when the center of mass lies above the hinge?",
                "options": [
                  {
                    "label": "It reduces the restoring stiffness.",
                    "feedback": "That's right. Weight makes the bar tilt farther when its center of mass lies above the hinge.",
                    "id": "a"
                  },
                  {
                    "label": "It increases the restoring stiffness.",
                    "feedback": "Weight makes the bar tilt farther when its center of mass lies above the hinge.",
                    "id": "b"
                  }
                ]
              },
              "formulaSources": [
                {
                  "label": "2024 Midterm 1",
                  "note": "The bar's upright position above the pivot in the Problem 2 figure determines the gravity-moment sign."
                },
                {
                  "label": "Module 2: Free vibration",
                  "note": "Derived from the moment balance and the small-angle approximation. In this inverted position, gravity reduces the restoring stiffness."
                }
              ],
              "id": "gmd24u1q2-s1"
            },
            {
              "title": "Transfer the inertia to the hinge",
              "content": "The source gives the moment of inertia about $G$, not $O$. Use the parallel-axis theorem:\n\n$$J_O=J_G+m(OG)^2=\\frac{mL^2}{12}+m\\left(\\frac L4\\right)^2=\\frac7{48}mL^2.$$\n\nThe other coefficients are:\n\n$$C=\\frac9{16}cL^2,\\qquad K=\\frac{11}{16}kL^2-\\frac14mgL.$$\n\nTherefore,\n\n$$\\boxed{\\frac7{48}mL^2\\ddot\\theta+\\frac9{16}cL^2\\dot\\theta+\\left(\\frac{11}{16}kL^2-\\frac14mgL\\right)\\theta=0}.$$\n\nWe can check the gravity sign using potential energy $mg(L/4)\\cos\\theta$, which decreases as the angle grows from zero.",
              "hint": "The inertia must refer to the axis used in the moment equation.",
              "rationale": {
                "whyThisMethod": "The inertia must refer to the axis used in the moment equation."
              },
              "formulaSources": [
                {
                  "label": "Module 2: Free vibration",
                  "note": "The parallel-axis theorem for the bar's inertia about the pivot."
                },
                {
                  "label": "Module 5: Viscous damping",
                  "note": "Derived by converting the damper velocity and force into a moment about the pivot."
                },
                {
                  "label": "2024 Midterm 1",
                  "note": "The arm lengths and mass, spring, and damper data in Problem 2."
                }
              ],
              "id": "gmd24u1q2-s2"
            },
            {
              "title": "Check stability and damping type",
              "content": "Using the problem's values and $g=9.81$:\n\n$$J_O=7,\\quad C=27,\\quad K=55-29.43=25.57.$$\n\nThe equation becomes $7\\ddot\\theta+27\\dot\\theta+25.57\\theta=0$. Because inertia, damping, and effective stiffness are positive, the system returns toward equilibrium.\n\n$$\\omega_n=\\sqrt{25.57/7}=1.91124\\,\\text{rad/s},\\qquad\\zeta=\\frac{27}{2\\sqrt{7(25.57)}}=1.00907.$$\n\nThe system is therefore **stable and overdamped**. The value is slightly greater than one, so the response does not oscillate. The general stability boundary is $k>4mg/(11L)$.",
              "hint": "Check the stiffness sign before using the damping-ratio formula.",
              "rationale": {
                "whyThisMethod": "Check the stiffness sign before using the damping-ratio formula."
              },
              "formulaSources": [
                {
                  "label": "Module 5: Viscous damping",
                  "note": "The effective-stiffness sign and the ratio of damping to critical damping determine the response type."
                }
              ],
              "id": "gmd24u1q2-s3"
            },
            {
              "title": "Use two real roots",
              "content": "Because $\\zeta>1$, we do not use the damped-sine form. Find the characteristic roots:\n\n$$s_{1,2}=\\frac{-27\\pm\\sqrt{27^2-4(7)(25.57)}}{14}.$$\n\nThe results are $s_1=-1.670636\\,\\text{s}^{-1}$ and $s_2=-2.186507\\,\\text{s}^{-1}$. Write\n\n$$\\theta(t)=Ae^{s_1t}+Be^{s_2t}.$$\n\nThe initial conditions give $A+B=0.1$ and $s_1A+s_2B=0$. Solving gives $A=0.4238479$ and $B=-0.3238479$.",
              "hint": "Two negative real roots represent two decay rates without oscillation.",
              "rationale": {
                "whyThisMethod": "Two negative real roots represent two decay rates without oscillation."
              },
              "formulaSources": [
                {
                  "label": "Module 5: Viscous damping",
                  "note": "The characteristic roots and the overdamped solution with initial conditions."
                }
              ],
              "id": "gmd24u1q2-s4"
            },
            {
              "title": "Check the response and choice of g",
              "content": "The response in radians is:\n\n$$\\boxed{\\theta(t)=0.4238479e^{-1.670636t}-0.3238479e^{-2.186507t}}.$$\n\nAt $t=0$, the two terms give $0.1$ rad. The derivative gives zero. As $t\\to\\infty$, both terms approach zero.\n\nIf your class uses $g=10\\,\\text{m/s}^2$, then $K=25$, $\\zeta=1.02050$, and\n\n$$\\theta(t)=0.3006887e^{-1.543917t}-0.2006887e^{-2.313226t}.$$\n\nBoth choices still give a stable, overdamped response.",
              "hint": "The initial conditions and the long-time limit directly check the solution constants.",
              "rationale": {
                "whyThisMethod": "The initial conditions and the long-time limit directly check the solution constants."
              },
              "formulaSources": [
                {
                  "label": "Module 5: Viscous damping",
                  "note": "The initial position and velocity determine the two exponential coefficients."
                },
                {
                  "label": "2024 Midterm 1",
                  "note": "The data and initial conditions come from Problem 2. Comparing two gravity values is a check added in the solution."
                }
              ],
              "id": "gmd24u1q2-s5"
            }
          ],
          "finalAnswer": "For $g=9.81\\,\\text{m/s}^2$: $$\\boxed{\\zeta=1.00907,\\quad \\theta(t)=0.4238479e^{-1.670636t}-0.3238479e^{-2.186507t}\\,\\text{rad}}$$ The system is stable and overdamped.",
          "takeaway": "Gravity does not always add stiffness. The center of mass's position relative to the hinge determines its sign.",
          "simulation": {
            "title": "Vertical bar with centre of mass above hinge",
            "caption": "FBD arrows show reference directions. The graph and motion use the same time; motion is magnified only for display.",
            "params": [
              {
                "label": "Initial angle",
                "key": "amplitude"
              }
            ]
          }
        },
        "gmd-2024-uas-1": {
          "title": "Identify spring stiffness and damping in a hinged beam",
          "source": "2024/2025 Final Exam · Problem 1",
          "exam": {
            "term": "Final exam"
          },
          "statement": "A uniform beam of mass $4\\,\\text{kg}$ and length $1\\,\\text{m}$ has a hinge $d=1$ cm from its left end. The damper lies $a=20$ cm from the hinge, and the spring $b=80$ cm away. The graph gives peaks $0.0289305\\,\\text{rad}$ at $1.010$ s and $0.0144972\\,\\text{rad}$ at $3.622$ s. There are 11 cycles between the peaks. Find the equation of motion, damping ratio, $k$, and $c$.",
          "given": [
            "$m=4\\,\\text{kg},\\ L=1\\,\\text{m},\\ d=0.01\\,\\text{m},\\ a=0.20\\,\\text{m},\\ b=0.80\\,\\text{m}$.",
            "$(t_1,\\Theta_1)=(1.010,0.0289305)$ and $(t_2,\\Theta_2)=(3.622,0.0144972)$.",
            "The graph shows 11 same-direction peak intervals between the two markers."
          ],
          "asked": "(a) The free-body diagram. (b) The small-angle model. (c) ζ. (d) k. (e) c.",
          "assumptions": [
            "Small motion about horizontal equilibrium.",
            "The figure measures dimensions a and b from the hinge, and d from the left end to the hinge.",
            "The graph readings contain rounding; the parameter results are estimates."
          ],
          "sourceNotes": [
            "The archive sits in the 2024 folder for academic year 2024/2025; the paper is dated 14 January 2025.",
            "Photos cover pages 1, 2, and 3 of a paper labeled as four pages. All three questions, totaling 100%, are readable; page 4 is unavailable."
          ],
          "steps": [
            {
              "title": "Find the inertia and force locations",
              "content": "The center of mass lies at the beam's midpoint, but the hinge is $d$ from the left end. The distance is therefore $OG=L/2-d=0.49$ m.\n\n$$J_O=\\frac{mL^2}{12}+m\\left(\\frac L2-d\\right)^2=\\frac4{12}+4(0.49)^2=1.293733\\,\\text{kg m}^2.$$\n\nIn the free-body diagram, draw weight at $G$, hinge reactions, the spring force at $b$, the damping force at $a$, and inertia couple $-J_O\\ddot\\theta$. Weight and the initial spring force balance the static moments.",
              "hint": "A hinge near the end still differs from a hinge exactly at the end.",
              "rationale": {
                "whyThisMethod": "A hinge near the end still differs from a hinge exactly at the end."
              },
              "formulaSources": [
                {
                  "label": "Final exam for the 2024 academic year - photo of page 1",
                  "note": "The mass, dimensions, and pivot-to-center-of-mass distance in the figure for Problem 1."
                },
                {
                  "label": "Module 2: Free vibration",
                  "note": "The parallel-axis theorem gives the inertia about the pivot."
                }
              ],
              "id": "gmd24uasq1-s1"
            },
            {
              "title": "Form the small-motion equation",
              "content": "The damper point moves vertically by $a\\theta$, and the spring point by $b\\theta$. The signed dynamic moments sum to zero:\n\n$$-ca^2\\dot\\theta-kb^2\\theta-J_O\\ddot\\theta=0.$$\n\nTherefore,\n\n$$\\boxed{J_O\\ddot\\theta+ca^2\\dot\\theta+kb^2\\theta=0}.$$\n\nAt horizontal equilibrium, the change in the weight moment has no linear term in $\\theta$. Weight therefore adds no linear angular stiffness in this model.",
              "hint": "Separate static moments from the moment changes that cause vibration.",
              "rationale": {
                "whyThisMethod": "Separate static moments from the moment changes that cause vibration.",
                "commonPitfall": "Don't insert mgL/2 as stiffness as you would for a vertical pendulum."
              },
              "formulaSources": [
                {
                  "label": "Final exam for the 2024 academic year - photo of page 1",
                  "note": "The spring and damper arms follow the figure for Problem 1."
                },
                {
                  "label": "Module 5: Viscous damping",
                  "note": "Derived from spring force, viscous force, and the moment balance; each arm enters squared."
                }
              ],
              "id": "gmd24uasq1-s2"
            },
            {
              "title": "Calculate the period from 11 cycles",
              "content": "The time difference between the markers is $\\Delta t=3.622-1.010=2.612$ s. The graph contains 11 cycles, not one:\n\n$$T_d=\\frac{2.612}{11}=0.237455\\,\\text{s},\\qquad\\omega_d=\\frac{2\\pi(11)}{2.612}=26.46058\\,\\text{rad/s}.$$\n\n$$\\delta=\\frac1{11}\\ln\\frac{0.0289305}{0.0144972}=0.06281281.$$\n\nThe cycle count matters: an error of one cycle directly changes the frequency and calculated stiffness.",
              "hint": "Use the number of same-direction peak intervals actually visible in the graph.",
              "rationale": {
                "whyThisMethod": "Use the number of same-direction peak intervals actually visible in the graph."
              },
              "formulaSources": [
                {
                  "label": "Final exam for the 2024 academic year - photo of page 2",
                  "note": "The time span in Problem 1's continuation graph covers eleven periods; the values come from the image."
                },
                {
                  "label": "Module 5: Viscous damping",
                  "note": "The relation between the damped period and damped angular frequency."
                }
              ],
              "id": "gmd24uasq1-s3"
            },
            {
              "title": "Convert decay into modal parameters",
              "content": "From the logarithmic decrement,\n\n$$\\zeta=\\frac{\\delta}{\\sqrt{4\\pi^2+\\delta^2}}=0.00999647.$$\n\n$$\\omega_n=\\frac{\\omega_d}{\\sqrt{1-\\zeta^2}}=26.46190\\,\\text{rad/s}.$$\n\nWe can also obtain the envelope decay rate directly:\n\n$$\\alpha=\\zeta\\omega_n=\\frac{\\ln(0.0289305/0.0144972)}{2.612}\\approx0.264526\\,\\text{s}^{-1}.$$\n\nThe damping is small, so $\\omega_n$ is almost equal to $\\omega_d$. That agrees with the many cycles before the amplitude drops substantially.",
              "hint": "The decay rate and oscillation frequency measure two different properties.",
              "rationale": {
                "whyThisMethod": "The decay rate and oscillation frequency measure two different properties."
              },
              "formulaSources": [
                {
                  "label": "Module 6.1 - Logarithmic decrement",
                  "note": "Derived from the peak-amplitude ratio and time interval to obtain the decay rate."
                },
                {
                  "label": "Module 5: Viscous damping",
                  "note": "The relation between decay rate, damping ratio, damped frequency, and natural frequency."
                }
              ],
              "id": "gmd24uasq1-s4"
            },
            {
              "title": "Convert the results back to the linear elements",
              "content": "From the rotational model, $kb^2=J_O\\omega_n^2$ and $ca^2=2J_O\\alpha$. Therefore,\n\n$$\\boxed{k=\\frac{1.293733(26.46190)^2}{0.80^2}=1415.49\\,\\text{N/m}}.$$\n\n$$\\boxed{c=\\frac{2(1.293733)(0.264526)}{0.20^2}=17.1113\\,\\text{N s/m}}.$$\n\nCheck the two-peak ratio using $e^{-\\alpha\\Delta t}\\approx0.5011$. This value agrees with $0.0144972/0.0289305$.",
              "hint": "The spring and damper have different arms, so don't swap b² and a².",
              "rationale": {
                "whyThisMethod": "The spring and damper have different arms, so don't swap b² and a²."
              },
              "formulaSources": [
                {
                  "label": "Module 5: Viscous damping",
                  "note": "Derived by recovering the rotational coefficients and dividing by the appropriate arms squared."
                },
                {
                  "label": "Final exam for the 2024 academic year - photo of page 1",
                  "note": "The inertia and geometric arms come from Problem 1; the final precision also depends on reading the graph on page 2."
                }
              ],
              "id": "gmd24uasq1-s5"
            }
          ],
          "finalAnswer": "$$\\boxed{\\zeta\\approx0.00999647,\\qquad k\\approx1415.49\\,\\text{N/m},\\qquad c\\approx17.1113\\,\\text{N s/m}}$$ This value uses the graph's 11 cycles and the inertia about the hinge offset by 1 cm.",
          "takeaway": "Reading the graph and hinge geometry accurately matters as much as the decay formula.",
          "simulation": {
            "title": "Rigid bar about a fixed hinge",
            "caption": "FBD arrows show reference directions. The graph and motion use the same time; motion is magnified only for display.",
            "params": [
              {
                "label": "Initial angle",
                "key": "amplitude"
              }
            ]
          }
        },
        "2025-uts1-q2": {
          "title": "Find damping and stiffness from two angular peaks",
          "source": "Midterm 1 2025 · Problem 2 · 45%",
          "exam": {
            "term": "Midterm 1"
          },
          "tags": [
            "viscous damping",
            "log decrement",
            "bar"
          ],
          "statement": "A uniform bar of length $L$ has a support at its right end. Damper $c$ attaches at the left end, a distance $L$ from the pin. Spring $k$ attaches at distance $a$ from the pin. The free-response graph shows two successive positive peaks: $\\theta_0=0.20^\\circ$ at $t=0$, and $\\theta_1=0.11^\\circ$ at $t=0.46\\,\\mathrm s$.\n\n**(a)** Draw the free-body diagram. **(b)** Derive the equation of motion. **(c)** Find the damping ratio. **(d)** Find the undamped and damped natural frequencies. **(e)** Calculate $c$ and $k$ for $m=1\\,\\mathrm{kg}$, $a=1\\,\\mathrm m$, and $L=4\\,\\mathrm m$.",
          "given": [
            "$J_G=mL^2/12$; the pin is at the bar's end.",
            "$\\theta_0=0.20^\\circ$, $\\theta_1=0.11^\\circ$, $T_d=0.46\\,\\mathrm s$.",
            "$m=1\\,\\mathrm{kg}$, $a=1\\,\\mathrm m$, $L=4\\,\\mathrm m$."
          ],
          "asked": "The free-body diagram, angular equation, $\\zeta$, $\\omega_d$, $\\omega_n$, $c$, and $k$.",
          "assumptions": [
            "Small angles about horizontal equilibrium; the spring already balances the static weight.",
            "The damping is viscous and constant. The two positive peaks in the graph are one period apart.",
            "The graph readings have two decimal places, so the identified parameters are estimates."
          ],
          "simulation": {
            "title": "Rigid bar about a fixed hinge",
            "caption": "FBD arrows show reference directions. The graph and motion use the same time; motion is magnified only for display.",
            "params": [
              {
                "label": "Initial angle",
                "key": "amplitude"
              }
            ]
          },
          "steps": [
            {
              "title": "Distinguish forces from moments",
              "content": "For angle magnitude $\\theta$, the damper point moves $L\\theta$ and the spring point moves $a\\theta$. The damper opposes velocity with force magnitude $cL\\dot\\theta$. The spring opposes displacement with force $ka\\theta$.\n\nIn the free-body diagram, show the pin reactions, weight at the center of mass, both forces, and the inertia couple. After subtracting static equilibrium, the dynamic moment balance about the pin becomes:\n\n$$-cL^2\\dot\\theta-ka^2\\theta-J_O\\ddot\\theta=0.$$\n\nEach arm appears twice: when converting angle to displacement, then when converting force to moment.",
              "rationale": {
                "whyThisMethod": "The same angle gives different displacements at the spring and damper points. Convert angle to force first, then multiply each force by its arm to obtain the moment.",
                "commonPitfall": "Using an arm only once leaves a force coefficient, not a moment coefficient."
              },
              "checkpoint": {
                "prompt": "A spring lies at distance a from the pin. What is the restoring coefficient in the angular equation?",
                "options": [
                  {
                    "label": "$ka^2$.",
                    "feedback": "Spring force $ka\\theta$ multiplied by arm $a$.",
                    "id": "2025-uts1-q2-arm-a"
                  },
                  {
                    "label": "$ka$.",
                    "feedback": "This value only relates angle to force, not yet to moment.",
                    "id": "2025-uts1-q2-arm-1"
                  },
                  {
                    "label": "$kL^2$.",
                    "feedback": "The spring attaches at a, not at the end L.",
                    "id": "2025-uts1-q2-arm-2"
                  }
                ]
              },
              "formulaSources": [
                {
                  "label": "Midterm 1 2025 paper",
                  "note": "The pivot, spring, and damper locations in the figure for Problem 2."
                },
                {
                  "label": "Module 5: Viscous damping",
                  "note": "Derived by converting spring and damper forces into moments about the pivot, using the arms squared."
                }
              ],
              "id": "2025-uts1-q2-s1"
            },
            {
              "title": "Transfer the moment of inertia to the pin",
              "content": "The problem gives the inertia about the center of mass. The pin lies $L/2$ from the center of mass. Use the parallel-axis theorem:\n\n$$J_O=J_G+m\\left(\\frac L2\\right)^2=\\frac{mL^2}{12}+\\frac{mL^2}{4}=\\frac{mL^2}{3}.$$\n\nThe angular equation is:\n\n$$\\frac{mL^2}{3}\\ddot\\theta+cL^2\\dot\\theta+ka^2\\theta=0.$$\n\nDefine $C_\\theta=cL^2$ and $K_\\theta=ka^2$. Both are rotational coefficients, so don't directly equate them to $c$ and $k$.",
              "rationale": {
                "whyThisMethod": "The bar rotates about the pin. The moment equation must use the inertia about that pin.",
                "commonPitfall": "Using mL²/12 makes the frequency twice its correct value for this geometry."
              },
              "formulaSources": [
                {
                  "label": "Module 2: Free vibration",
                  "note": "The parallel-axis theorem for a uniform bar."
                },
                {
                  "label": "Midterm 1 2025 paper",
                  "note": "The mass, length, and bar inertia given in the continuation of Problem 2."
                }
              ],
              "id": "2025-uts1-q2-s2"
            },
            {
              "title": "Calculate decay per period",
              "content": "The ratio of two same-direction peaks gives the **logarithmic decrement**, a measure of amplitude decay over one cycle:\n\n$$\\delta=\\ln\\frac{\\theta_0}{\\theta_1}=\\ln\\frac{0.20}{0.11}=0.597837.$$\n\nA ratio of degrees to degrees is dimensionless. We don't need to convert either value to radians for this ratio. The exact relation to the damping ratio is:\n\n$$\\zeta=\\frac{\\delta}{\\sqrt{4\\pi^2+\\delta^2}}=0.0947209.$$\n\nThe value $0<\\zeta<1$ agrees with the graph's continued oscillation.",
              "rationale": {
                "whyThisMethod": "Same-direction peaks have the same phase. Their ratio cancels the oscillating factor, so its logarithm directly gives the decay over one period.",
                "commonPitfall": "A positive peak and the nearest trough are not one period apart; that choice requires a half-cycle factor."
              },
              "hint": "Use positive peak to positive peak, not peak to trough.",
              "formulaSources": [
                {
                  "label": "Module 6.1 - Logarithmic decrement",
                  "note": "The log ratio of two same-direction peaks and its inversion to obtain the damping ratio."
                },
                {
                  "label": "Midterm 1 2025 paper",
                  "note": "The 0.20° and 0.11° peaks in Problem 2."
                }
              ],
              "id": "2025-uts1-q2-s3"
            },
            {
              "title": "Distinguish damped and natural frequencies",
              "content": "The peaks at $0$ and $0.46\\,\\mathrm s$ are one period apart. Therefore:\n\n$$\\omega_d=\\frac{2\\pi}{0.46}=13.6591\\,\\mathrm{rad/s},\\qquad f_d=\\frac1{0.46}=2.17391\\,\\mathrm{Hz}.$$\n\nThe undamped natural frequency is slightly higher:\n\n$$\\omega_n=\\frac{\\omega_d}{\\sqrt{1-\\zeta^2}}=13.7208\\,\\mathrm{rad/s},\\qquad f_n=2.18373\\,\\mathrm{Hz}.$$\n\nThe graph measures $\\omega_d$. We apply the damping correction before calculating stiffness.",
              "rationale": {
                "whyThisMethod": "The spring and inertia set the natural frequency; damping lowers the observed oscillation frequency.",
                "commonPitfall": "Treating 1/T as rad/s loses the factor 2π."
              },
              "formulaSources": [
                {
                  "label": "Module 5: Viscous damping",
                  "note": "The relation between period, damped frequency, and natural frequency."
                },
                {
                  "label": "Midterm 1 2025 paper",
                  "note": "The 0.46 s interval between successive peaks in Problem 2."
                }
              ],
              "id": "2025-uts1-q2-s4"
            },
            {
              "title": "Recover k and c",
              "content": "With $m=1$ and $L=4$, $J_O=16/3\\,\\mathrm{kg\\,m^2}$. From $K_\\theta=J_O\\omega_n^2$:\n\n$$k=\\frac{J_O\\omega_n^2}{a^2}=\\frac{(16/3)(13.720789)^2}{1^2}=1004.05\\,\\mathrm{N/m}.$$\n\nFrom $C_\\theta=2\\zeta J_O\\omega_n$:\n\n$$c=\\frac{2\\zeta J_O\\omega_n}{L^2}=\\frac{2(0.0947209)(16/3)(13.720789)}{16}=0.866430\\,\\mathrm{N\\,s/m}.$$\n\nThe value $c$ looks small because the damper's arm is four times the spring's arm. The squared arm increases its damping effect.",
              "rationale": {
                "whyThisMethod": "Identification gives the rotational coefficients; dividing by the arms squared recovers the physical component values.",
                "commonPitfall": "Reporting Cθ as c gives the wrong units and value."
              },
              "formulaSources": [
                {
                  "label": "Module 5: Viscous damping",
                  "note": "Derived by recovering the rotational coefficients, then dividing by the spring or damper arm squared."
                },
                {
                  "label": "Midterm 1 2025 paper",
                  "note": "The attachment arms, mass, and bar length from Problem 2."
                }
              ],
              "id": "2025-uts1-q2-s5"
            },
            {
              "title": "Check both peaks again",
              "content": "The amplitude-envelope decay rate is $\\alpha=\\zeta\\omega_n=1.299646\\,\\mathrm{s^{-1}}$. Over one period:\n\n$$\\frac{\\theta_1}{\\theta_0}=e^{-\\alpha T_d}=e^{-(1.299646)(0.46)}=0.55.$$\n\nThe result exactly matches $0.11/0.20$. For the animation, initial angle $0.20^\\circ$ equals $0.00349066\\,\\mathrm{rad}$; the peak ratio stays the same after conversion.",
              "rationale": {
                "whyThisMethod": "We use the calculated parameters to predict the measured peak ratio again. Agreement checks our use of the period, logarithm, and damping ratio together."
              },
              "formulaSources": [
                {
                  "label": "Module 6.1 - Logarithmic decrement",
                  "note": "The peak ratio after one period follows the logarithmic decrement."
                },
                {
                  "label": "Module 5: Viscous damping",
                  "note": "Release from rest sets the sine coefficient in the free response."
                },
                {
                  "label": "Midterm 1 2025 paper",
                  "note": "The solution reuses the two peaks in Problem 2 to check the calculated parameters; this check is an added part of the explanation."
                }
              ],
              "id": "2025-uts1-q2-s6"
            }
          ],
          "finalAnswer": "$$\\boxed{\\begin{aligned}\\frac{mL^2}{3}\\ddot\\theta+cL^2\\dot\\theta+ka^2\\theta&=0,\\\\\\zeta&\\approx0.09472,\\\\\\omega_d&\\approx13.6591\\,\\mathrm{rad/s},\\quad\\omega_n\\approx13.7208\\,\\mathrm{rad/s},\\\\c&\\approx0.8664\\,\\mathrm{N\\,s/m},\\quad k\\approx1004.1\\,\\mathrm{N/m}.\\end{aligned}}$$",
          "takeaway": "The graph gives the period and peak ratio. Geometry determines how to convert the identified parameters into c and k."
        },
        "2025-uas-q1": {
          "title": "Initial response of a rod pinned at one-quarter length",
          "source": "Final exam 2025 · Problem 1 · 20%",
          "exam": {
            "term": "Final exam"
          },
          "statement": "A uniform bar of mass $m=3\\,\\mathrm{kg}$ and length $L=4\\,\\mathrm m$ has a pin at distance $L/4$ from its left end. Damper $c=6\\,\\mathrm{N\\,s/m}$ restrains the left end; spring $k=1\\,\\mathrm{N/m}$ restrains the right end.\n\n**(a)** Draw the dynamic free-body diagram. **(b)** Derive the equation of motion. **(c)** Find $\\theta(t)$ for $\\theta(0)=0.1\\,\\mathrm{rad}$ and $\\dot\\theta(0)=0$.",
          "given": [
            "$m=3\\,\\mathrm{kg}$, $L=4\\,\\mathrm m$, $c=6\\,\\mathrm{N\\,s/m}$, $k=1\\,\\mathrm{N/m}$.",
            "Left arm $L/4=1\\,\\mathrm m$; right arm $3L/4=3\\,\\mathrm m$.",
            "$\\theta_0=0.1\\,\\mathrm{rad}$, $\\dot\\theta_0=0$."
          ],
          "asked": "The angular equation and response to the initial conditions.",
          "assumptions": [
            "Measure the small angle from horizontal equilibrium; the spring already supports the static weight.",
            "A rigid, uniform bar; a frictionless pin; a linear viscous damper.",
            "The positive θ direction is clockwise, following the figure."
          ],
          "simulation": {
            "title": "Rigid bar about a fixed hinge",
            "caption": "FBD arrows show reference directions. The graph and motion use the same time; motion is magnified only for display.",
            "params": [
              {
                "label": "Initial angle",
                "key": "amplitude"
              }
            ]
          },
          "steps": [
            {
              "title": "Mark the pin, center of mass, and both arms",
              "content": "The bar's center of mass lies at $L/2$ from the left end. Because the pin lies at $L/4$, the center-of-mass distance from the pin is $L/4$.\n\nFor $\\theta>0$, the right end moves down and the left end moves up. Their displacement magnitudes are $3L\\theta/4$ and $L\\theta/4$. In the free-body diagram, the spring opposes the right-end displacement; the damper opposes the left-end velocity. Add the pin reactions, weight, inertia force, and inertia couple.\n\nIf you place the inertia force at the center of mass, use $-m\\mathbf a_G$ and couple $-J_G\\ddot\\theta$. Together they equal the total couple $-J_O\\ddot\\theta$ about the pin. Don't count both forms at once.",
              "rationale": {
                "whyThisMethod": "The rotation axis is neither the center of mass nor the end. Drawing the arms helps you choose the correct inertia formula.",
                "commonPitfall": "Don't use mL²/3 just because the bar has a pin."
              },
              "formulaSources": [
                {
                  "label": "2025 Final Exam",
                  "note": "The pivot at one-quarter of the length, the spring and damper, and the rotation direction in Problem 1."
                },
                {
                  "label": "Module 1: Introduction",
                  "note": "The free-body diagram and moment balance keep the arms and force signs consistent."
                }
              ],
              "id": "2025-uas-q1-s1"
            },
            {
              "title": "Calculate the inertia and rotational coefficients",
              "content": "Use the parallel-axis theorem to obtain:\n\n$$J_O=\\frac{mL^2}{12}+m\\left(\\frac L4\\right)^2=\\frac{7mL^2}{48}=7\\,\\mathrm{kg\\,m^2}.$$\n\nThe angular damping and stiffness coefficients are:\n\n$$C_\\theta=c\\left(\\frac L4\\right)^2=6\\,\\mathrm{N\\,m\\,s/rad},\\qquad K_\\theta=k\\left(\\frac{3L}{4}\\right)^2=9\\,\\mathrm{N\\,m/rad}.$$\n\nA spring farther from the pin gives greater rotational stiffness through the arm squared.",
              "rationale": {
                "whyThisMethod": "The pin lies between the end and the center of mass. The parallel-axis theorem adjusts the inertia to the actual pin location. Each arm squared then converts the spring and damper into rotational coefficients.",
                "commonPitfall": "The end-of-bar inertia formula does not fit a pin at one-quarter of the length."
              },
              "checkpoint": {
                "prompt": "What is the distance from the pin to the center of mass?",
                "options": [
                  {
                    "label": "$L/4$.",
                    "feedback": "The center of mass lies L/2 from the left, while the pin lies at L/4.",
                    "id": "2025-uas-q1-inertia-a"
                  },
                  {
                    "label": "$L/2$.",
                    "feedback": "L/2 is the center-of-mass distance from the end, not from the pin in this problem.",
                    "id": "2025-uas-q1-inertia-1"
                  },
                  {
                    "label": "$3L/4$.",
                    "feedback": "That distance is the right-end arm.",
                    "id": "2025-uas-q1-inertia-2"
                  }
                ]
              },
              "formulaSources": [
                {
                  "label": "Module 2: Free vibration",
                  "note": "The bar's inertia about the pivot uses the parallel-axis theorem."
                },
                {
                  "label": "Module 5: Viscous damping",
                  "note": "The rotational damping and stiffness coefficients contain the arms squared."
                },
                {
                  "label": "2025 Final Exam",
                  "note": "The mass, length, spring value, and damper value come from Problem 1."
                }
              ],
              "id": "2025-uas-q1-s2"
            },
            {
              "title": "Form the equation of motion",
              "content": "After subtracting static equilibrium, the D'Alembert moment balance is:\n\n$$-J_O\\ddot\\theta-C_\\theta\\dot\\theta-K_\\theta\\theta=0.$$\n\nUsing the problem's values:\n\n$$7\\ddot\\theta+6\\dot\\theta+9\\theta=0.$$\n\nWeight adds no linear term in $\\theta$ near this horizontal position. The weight moment varies with $\\cos\\theta$, which has no first-order term near $\\theta=0$. Static equilibrium already includes its constant effect.",
              "rationale": {
                "whyThisMethod": "The vibration coordinate measures departure from equilibrium, so the static load does not become a new excitation.",
                "commonPitfall": "Gravity acts differently on a horizontal bar than on a vertical pendulum, which does have linear gravitational stiffness."
              },
              "formulaSources": [
                {
                  "label": "Module 5: Viscous damping",
                  "note": "The equation of free motion with viscous damping."
                },
                {
                  "label": "Module 2: Free vibration",
                  "note": "Measure the vibration coordinate from static equilibrium. The horizontal bar's lack of a first-order gravity term follows from this problem's geometry, not a vertical pendulum."
                },
                {
                  "label": "2025 Final Exam",
                  "note": "The horizontal equilibrium in the figure for Problem 1 determines the linearized gravity moment."
                }
              ],
              "id": "2025-uas-q1-s3"
            },
            {
              "title": "Identify the response type",
              "content": "The decay rate $\\alpha=C_\\theta/(2J_O)$ and natural frequency are:\n\n$$\\alpha=\\frac37=0.428571\\,\\mathrm{s^{-1}},\\qquad\\omega_n=\\sqrt{\\frac97}=1.133893\\,\\mathrm{rad/s}.$$\n\nThe damping ratio is $\\zeta=\\alpha/\\omega_n=0.377964<1$, so the response still oscillates. Its damped frequency is:\n\n$$\\omega_d=\\sqrt{\\omega_n^2-\\alpha^2}=\\frac{3\\sqrt6}{7}=1.049781\\,\\mathrm{rad/s}.$$\n\nWe choose sine and cosine with an exponential envelope because the characteristic roots are complex.",
              "rationale": {
                "whyThisMethod": "The damping value determines the valid time-response form. Comparing decay rate with natural frequency tells us whether we need sine and cosine or only real exponentials."
              },
              "hint": "Check ζ before choosing the time-response form.",
              "formulaSources": [
                {
                  "label": "Module 5: Viscous damping",
                  "note": "Definitions of decay rate, damping ratio, natural frequency, and damped frequency."
                }
              ],
              "id": "2025-uas-q1-s4"
            },
            {
              "title": "Apply both initial conditions",
              "content": "Write $\\theta(t)=e^{-\\alpha t}(A\\cos\\omega_dt+B\\sin\\omega_dt)$. At $t=0$, $A=\\theta_0=0.1$.\n\nThe derivative at $t=0$ is $\\dot\\theta(0)=-\\alpha A+\\omega_dB$. To make the velocity zero:\n\n$$B=\\frac{\\alpha A}{\\omega_d}=\\frac{0.1}{\\sqrt6}=0.04082483.$$\n\nTherefore:\n\n$$\\theta(t)=e^{-3t/7}\\left[0.1\\cos\\left(\\frac{3\\sqrt6}{7}t\\right)+\\frac{0.1}{\\sqrt6}\\sin\\left(\\frac{3\\sqrt6}{7}t\\right)\\right].$$\n\nThe sine term is still needed even with zero initial velocity. It cancels the exponential envelope's derivative at $t=0$.",
              "rationale": {
                "whyThisMethod": "The two constants must satisfy both initial conditions at once.",
                "commonPitfall": "Using only θ=0.1e⁻αt cosωdt gives initial velocity −0.1α, not zero."
              },
              "formulaSources": [
                {
                  "label": "Module 5: Viscous damping",
                  "note": "The underdamped response with initial position and velocity."
                },
                {
                  "label": "2025 Final Exam",
                  "note": "The initial angle of 0.1 rad and zero initial velocity in Problem 1."
                }
              ],
              "id": "2025-uas-q1-s5"
            },
            {
              "title": "Check the initial conditions and energy",
              "content": "At $t=0$, the cosine term gives $0.1$ and the sine term is zero. The initial derivative is $-(3/7)(0.1)+(3\\sqrt6/7)(0.1/\\sqrt6)=0$.\n\nThe original equation also gives $\\ddot\\theta(0)=-(9/7)(0.1)=-0.128571\\,\\mathrm{rad/s^2}$. The negative sign points back toward equilibrium. Energy decreases according to $\\dot E=-C_\\theta\\dot\\theta^2\\le0$, so the amplitude must not grow.",
              "rationale": {
                "whyThisMethod": "Substituting zero time checks both initial conditions. The acceleration sign and energy rate check the restoring direction and the damper's passive behavior. The response must pass all these checks."
              },
              "formulaSources": [
                {
                  "label": "Module 5: Viscous damping",
                  "note": "Differentiate the obtained response to check the initial conditions and equation of motion."
                },
                {
                  "label": "Module 3: Energy method",
                  "note": "The mechanical-energy expression; its loss rate follows from the viscous equation of motion."
                }
              ],
              "id": "2025-uas-q1-s6"
            }
          ],
          "finalAnswer": "$$\\boxed{7\\ddot\\theta+6\\dot\\theta+9\\theta=0}$$\n\n$$\\boxed{\\theta(t)=e^{-0.428571t}[0.1\\cos(1.049781t)+0.04082483\\sin(1.049781t)]\\ \\mathrm{rad}.}$$\n\nTime $t$ is in seconds; the result uses the small-angle model.",
          "takeaway": "Zero initial velocity does not remove the sine term when the response envelope also changes with time."
        },
        "gmd-viscous-practice": {
          "title": "Practice: select the right peak data",
          "tags": [
            "damping",
            "response data"
          ],
          "intro": "These original exercises use response patterns to assess the model. References: [Module 5: Viscous Damping, pages 3 to 10](https://drive.google.com/file/d/18_PrRHUoJm04oBGxYVvw0wBYMlD0pMiS/view); [Module 6-1: Logarithmic Decrement, pages 3 to 6](https://drive.google.com/file/d/1ojNmQ6-xNWr7m8RE7lvDWELI9k3WVcW4/view).",
          "questions": [
            {
              "prompt": "The recorded time from a positive peak to the nearest negative peak is 0.3 s. If they are successive extrema, what is the damped period?",
              "explanation": "Check the peak directions before calculating frequency.",
              "options": [
                {
                  "label": "$0{,}3\\,\\text{s}$",
                  "feedback": "Two successive opposite-direction peaks are only half a period apart.",
                  "id": "gmd-viscous-pr-q1-o1"
                },
                {
                  "label": "$0{,}6\\,\\text{s}$",
                  "feedback": "Correct. One period returns to a peak in the same direction.",
                  "id": "gmd-viscous-pr-q1-o2"
                },
                {
                  "label": "$0{,}15\\,\\text{s}$",
                  "feedback": "The period is longer than the interval between two opposite-direction peaks.",
                  "id": "gmd-viscous-pr-q1-o3"
                }
              ],
              "id": "gmd-viscous-pr-q1"
            },
            {
              "prompt": "Someone claims that greater damping always makes the mass return faster. What limits that claim?",
              "explanation": "For $\\zeta\\gg1$, the slow root approaches $-\\omega_n/(2\\zeta)$; its magnitude actually decreases.",
              "options": [
                {
                  "label": "The claim holds without limit.",
                  "feedback": "An overdamped response can return more slowly because one root approaches zero.",
                  "id": "gmd-viscous-pr-q2-o1"
                },
                {
                  "label": "The claim is wrong because a damper always adds energy.",
                  "feedback": "A passive viscous damper removes energy, but the return rate does not always increase.",
                  "id": "gmd-viscous-pr-q2-o2"
                },
                {
                  "label": "Damping beyond the critical value can slow the mass's return.",
                  "feedback": "Correct. Removing oscillation and speeding up the return are different outcomes.",
                  "id": "gmd-viscous-pr-q2-o3"
                }
              ],
              "id": "gmd-viscous-pr-q2"
            },
            {
              "prompt": "The last small peak in a record is about as large as the measurement noise. What is the best step for identifying damping?",
              "explanation": "A reliable model needs readable data and the correct cycle count.",
              "options": [
                {
                  "label": "Use several clear early peaks and check that their ratios are consistent.",
                  "feedback": "Correct. Data near the noise level can distort the peak ratio.",
                  "id": "gmd-viscous-pr-q3-o1"
                },
                {
                  "label": "Use the smallest peak because it must be the most accurate.",
                  "feedback": "Noise has a greater relative effect on small peaks.",
                  "id": "gmd-viscous-pr-q3-o2"
                },
                {
                  "label": "Ignore the cycle count to simplify the result.",
                  "feedback": "The cycle count determines the divisor in the logarithmic decrement.",
                  "id": "gmd-viscous-pr-q3-o3"
                }
              ],
              "id": "gmd-viscous-pr-q3"
            }
          ],
          "guidedTasks": [
            {
              "title": "Find the missing divisor",
              "prompt": "The first and fourth same-direction peaks have amplitudes of 12 mm and 6 mm.",
              "workSample": "A classmate writes $\\delta=\\ln(12/6)$ and immediately calculates $\\zeta=\\delta/\\sqrt{4\\pi^2+\\delta^2}$.",
              "question": {
                "prompt": "Which part needs to change?",
                "explanation": "By definition, δ is the logarithmic decrement per cycle. Since there are three cycles, divide the total logarithm by three.",
                "options": [
                  {
                    "label": "Replace the natural logarithm with a base-10 logarithm.",
                    "feedback": "Exponential decay uses the natural logarithm.",
                    "id": "gmd-viscous-guided-q-o1"
                  },
                  {
                    "label": "Use $\\delta=\\frac13\\ln(12/6)$.",
                    "feedback": "Correct. Three cycles separate those two peaks.",
                    "id": "gmd-viscous-guided-q-o2"
                  },
                  {
                    "label": "Invert the ratio to $\\ln(6/12)$.",
                    "feedback": "An inverted ratio gives a negative decrement for a decaying response.",
                    "id": "gmd-viscous-guided-q-o3"
                  }
                ]
              },
              "id": "gmd-viscous-guided"
            }
          ],
          "essayTasks": [
            {
              "title": "Find the parameters from a free-vibration record",
              "prompt": "The known system mass is $2\\,\\text{kg}$. The first and fourth same-direction peaks are $12\\,\\text{mm}$ and $6\\,\\text{mm}$, separated by $1{,}5\\,\\text{s}$. Assume free vibration with linear viscous damping. Set out the steps to find $\\zeta$, $\\omega_n$, $k$, and $c$. Explain two data checks you must make before accepting the model.",
              "sections": [
                "Known and find",
                "Assumptions and model",
                "Analysis",
                "Results and checks"
              ],
              "hints": [
                "Count the cycles from the peak numbers.",
                "Find $\\delta$ per cycle and $T_d$ per cycle, then determine $\\zeta$ and $\\omega_d$.",
                "Correct $\\omega_d$ to obtain $\\omega_n$, then use $k=m\\omega_n^2$ and $c=2m\\omega_n\\zeta$."
              ],
              "rubric": [
                {
                  "label": "Reading the data",
                  "fullCredit": "Recognizes three cycles, same-direction peaks, and an amplitude ratio that needs no conversion from mm.",
                  "commonPartialError": "Uses four cycles or one cycle.",
                  "id": "gmd-viscous-essay-rubric-1"
                },
                {
                  "label": "Identification sequence",
                  "fullCredit": "Calculates δ, ζ, ωd, then ωn before k and c.",
                  "commonPartialError": "Equates ωd and ωn without stating an approximation.",
                  "id": "gmd-viscous-essay-rubric-2"
                },
                {
                  "label": "Results and units",
                  "fullCredit": "Gives numerical parameters with consistent units and reasonable precision.",
                  "commonPartialError": "Gives ζ units or reports c in N/m.",
                  "id": "gmd-viscous-essay-rubric-3"
                },
                {
                  "label": "Checking the model",
                  "fullCredit": "Checks for consistent peak ratios and the absence of forcing, dominant noise, or other damping.",
                  "commonPartialError": "Assumes every decaying response has viscous damping.",
                  "id": "gmd-viscous-essay-rubric-4"
                }
              ],
              "verifiedOutline": "There are three cycles. Therefore, $\\delta=\\ln2/3=0{,}23105$, $T_d=1{,}5/3=0{,}5\\,\\text{s}$, and $\\zeta=0{,}03675$. We obtain $\\omega_d=12{,}566\\,\\text{rad/s}$ and $\\omega_n=12{,}575\\,\\text{rad/s}$. Next, $k\\approx316{,}25\\,\\text{N/m}$ and $c\\approx1{,}8484\\,\\text{N s/m}$. Check other peaks: their ratios should stay nearly constant, and the period should stay stable. Make sure the external force has ended and the amplitude remains above the noise level. If peak differences stay constant instead, consider Coulomb friction.",
              "id": "gmd-viscous-essay"
            }
          ]
        }
      }
    },
    "gmd-coulomb": {
      "title": "Dry friction damping",
      "items": {
        "gmd-coulomb-material": {
          "title": "Recognize friction from the decrease in amplitude",
          "tags": [
            "Coulomb",
            "friction",
            "stopping"
          ],
          "examHook": {
            "prompt": "Both records show decay. The first has a fixed peak ratio; the second has a fixed peak difference. Do they use the same damping model?",
            "targetOutcome": "You can form the equation for each direction of motion, calculate amplitude decay, and check when the mass stops."
          },
          "keyFormula": {
            "label": "Amplitude decay due to Coulomb friction",
            "note": "Kinetic friction is proportional to the normal force while the mass slides. Check static friction each time the velocity reaches zero."
          },
          "body": "Dry friction opposes sliding. The **Coulomb model** assumes a fixed kinetic friction magnitude, $F_c=\\mu_kN$. This force is not proportional to speed as a viscous damping force is.\n\n### Example: motion stops before returning to zero\n\nLearning example: $m=2\\,\\text{kg}$, $k=200\\,\\text{N/m}$, $\\mu_s=\\mu_k=0{,}10$, and $g=9{,}81\\,\\text{m/s}^2$. Release the mass on a horizontal surface from $x_0=60\\,\\text{mm}$.\n\n1. Calculate $F_c=\\mu mg=1{,}962\\,\\text{N}$. Static friction can hold the mass within $|x|\\le F_c/k=9{,}81\\,\\text{mm}$.\n2. Each complete half cycle reduces the turning point magnitude by $2F_c/k=19{,}62\\,\\text{mm}$.\n3. The turning points are $+60$, $-40{,}38$, $+20{,}76$, then $-1{,}14\\,\\text{mm}$. At the last point, the spring force cannot restart the motion.\n\n$$\\boxed{x_{\\rm akhir}=-1{,}14\\,\\text{mm},\\quad t_{\\rm berhenti}=3\\pi/10=0{,}9425\\,\\text{s}}$$\n\nA nonzero final position makes sense: static friction balances the remaining spring force. Do not keep applying the amplitude formula until it produces a negative amplitude.\n\nReference: [Module 6-2: Friction Damping, pp. 2 to 6](https://drive.google.com/file/d/1A8EZhJS7Si8gUhHk0hFebhCg1RKM236_/view). The numbers above form an original example designed to make the stopping stage clear.",
          "microUnits": [
            {
              "title": "Find the friction sign from velocity",
              "intuition": "Position tells us which side of equilibrium the mass is on. Velocity tells us its direction of motion. The spring force opposes displacement, while friction opposes velocity.",
              "formal": "During sliding, $$m\\ddot x+kx+F_c\\operatorname{sgn}(\\dot x)=0.$$ If $\\dot x>0$, the friction force is $-F_c$. If $\\dot x<0$, the friction force is $+F_c$. The normal force $N$ has units of N, and the friction coefficient $\\mu_k$ is dimensionless.",
              "validityBounds": "The signum form describes only the sliding phase. At zero velocity, apply the static friction condition instead of setting friction to zero.",
              "decisionCheck": {
                "prompt": "The mass is to the right of equilibrium but moves left. Which way does friction act?",
                "explanation": "Read the signs of x and velocity separately.",
                "options": [
                  {
                    "label": "Left, because x is positive.",
                    "feedback": "Position determines the spring force, not the friction direction.",
                    "id": "gmd-coulomb-u1-q-o1"
                  },
                  {
                    "label": "Right, because the motion is to the left.",
                    "feedback": "Correct. Kinetic friction opposes the velocity direction.",
                    "id": "gmd-coulomb-u1-q-o2"
                  },
                  {
                    "label": "Zero as the mass approaches equilibrium.",
                    "feedback": "Kinetic friction continues to act while the mass slides.",
                    "id": "gmd-coulomb-u1-q-o3"
                  }
                ]
              },
              "id": "gmd-coulomb-u1"
            },
            {
              "title": "Use a temporary equilibrium for each half cycle",
              "intuition": "While the direction of motion stays the same, friction is constant. We can write a harmonic solution about a shifted equilibrium, then switch branches when the motion reverses.",
              "formal": "Starting from $x(0)=A>0$ and $\\dot x(0)=0$, motion to the left satisfies $m\\ddot x+kx=F_c$. Its solution is $$x(t)=\\left(A-\\frac{F_c}{k}\\right)\\cos\\omega_nt+\\frac{F_c}{k},\\quad\\omega_n=\\sqrt{k/m}.$$ The first turning point at $t=\\pi/\\omega_n$ is $-A+2F_c/k$.",
              "validityBounds": "The motion must first start: kA > μsN. At each turning point, check whether static friction holds the mass before using the next branch.",
              "decisionCheck": {
                "prompt": "Why does the half cycle solution contain the constant term Fc/k?",
                "explanation": "Substituting $z=x-F_c/k$ gives $m\\ddot z+kz=0$ for the branch moving left.",
                "options": [
                  {
                    "label": "The mass changes as it moves.",
                    "feedback": "The mass stays fixed; a constant force shifts the equilibrium for that motion branch.",
                    "id": "gmd-coulomb-u2-q-o1"
                  },
                  {
                    "label": "The period always changes.",
                    "feedback": "During ideal sliding, the angular frequency remains $\\sqrt{k/m}$.",
                    "id": "gmd-coulomb-u2-q-o2"
                  },
                  {
                    "label": "Constant friction shifts the equilibrium for that branch.",
                    "feedback": "Correct. We solve an equation with a constant right side.",
                    "id": "gmd-coulomb-u2-q-o3"
                  }
                ]
              },
              "id": "gmd-coulomb-u2"
            },
            {
              "title": "Distinguish a fixed difference from a fixed ratio",
              "intuition": "Frictional energy loss is proportional to sliding distance. As a result, the difference between successive turning point magnitudes stays fixed while those motion branches still occur.",
              "formal": "For turning point magnitudes $A$ and $B$, $$\\tfrac12k(A^2-B^2)=F_c(A+B).$$ Dividing by $A+B$ gives $A-B=2F_c/k$. Peaks on the same side are one cycle apart, so their difference is $4F_c/k$.",
              "validityBounds": "Do not use the viscous logarithmic decrement when the data show a fixed difference. Real data may contain both damping types.",
              "decisionCheck": {
                "prompt": "Peaks on the same side decrease from 30 to 24 to 18 mm. Which initial model fits best?",
                "explanation": "Choose a model from the decay pattern, then check whether the pattern holds across more data.",
                "options": [
                  {
                    "label": "Coulomb, because the peak difference stays fixed.",
                    "feedback": "Correct. A decrease of 6 mm per cycle fits a constant friction model.",
                    "id": "gmd-coulomb-u3-q-o1"
                  },
                  {
                    "label": "Viscous, because all the peaks shrink.",
                    "feedback": "Decay alone does not distinguish the models. The ratios 30/24 and 24/18 differ.",
                    "id": "gmd-coulomb-u3-q-o2"
                  },
                  {
                    "label": "Undamped, because the period can stay fixed.",
                    "feedback": "A nearly fixed period does not mean that energy stays fixed.",
                    "id": "gmd-coulomb-u3-q-o3"
                  }
                ]
              },
              "id": "gmd-coulomb-u3"
            }
          ],
          "derivations": [
            {
              "title": "Use static friction for the stopping condition",
              "content": "At a turning point, $\\dot x=0$. If $|kx|\\le\\mu_sN$, static friction can balance the spring and the mass remains at rest. If $|kx|>\\mu_sN$, the mass starts moving again. Once it slides, the friction magnitude becomes $\\mu_kN$. Do not equate $\\mu_s$ and $\\mu_k$ unless the question or model assumptions allow it.",
              "id": "gmd-coulomb-stop"
            }
          ],
          "checkpoints": [
            "I find the friction direction from the velocity direction.",
            "I distinguish half cycle intervals from full cycle intervals.",
            "I check static friction at turning points."
          ],
          "simulation": {
            "title": "Dry-friction decay and stopping",
            "caption": "Sample values for exploration; the drawing follows the system layout. FBD arrows show reference directions, not force magnitudes.",
            "params": [
              {
                "label": "Initial displacement",
                "key": "amplitude"
              }
            ]
          }
        },
        "gmd-2024-uts1-3": {
          "title": "Assess spring and damping test results",
          "source": "Midterm 1 2024 · Problem 3",
          "exam": {
            "term": "Midterm 1"
          },
          "statement": "Explain four ways to find spring stiffness, how to distinguish viscous damping from Coulomb friction using the response, and how initial conditions affect natural frequency.",
          "given": [
            "The spring operates within its linear range.",
            "The supplied course folder does not contain a detailed lab manual."
          ],
          "asked": "(a) Four methods to test or calculate stiffness. (b) Response features of the two damping models. (c) The role of initial conditions.",
          "assumptions": [
            "The four approaches below are valid mechanics methods; they do not claim to reproduce a specific lab procedure.",
            "The frequency conclusion in part (c) uses a linear model with fixed m and k."
          ],
          "sourceNotes": [
            "The question refers to a lab session, but the course folder has no lab manual. Match the procedure names to your class notes.",
            "The geometric spring formula assumes round wire and a small helix angle; step two provides an additional reference."
          ],
          "steps": [
            {
              "title": "Measure stiffness from load and free vibration",
              "content": "**Method 1: Static test.** Add several known loads, measure the change in length, and find the slope of force against deflection:\n\n$$k=\\frac{\\Delta F}{\\Delta x}.$$\n\nUse several points so an initial force or an incorrect zero does not directly change the result.\n\n**Method 2: Free vibration test.** Attach a known effective mass $m_{\\mathrm{eq}}$. Use the period and decay to calculate $\\omega_d$ and $\\zeta$, then\n\n$$k=m_{\\mathrm{eq}}\\omega_n^2=\\frac{m_{\\mathrm{eq}}\\omega_d^2}{1-\\zeta^2}.$$\n\nFor very weak damping, the approximation is $k\\approx4\\pi^2m_{\\mathrm{eq}}/T_d^2$. The support mass and the spring's mass contribution can affect $m_{\\mathrm{eq}}$.",
              "hint": "These measurements use different data: static response and vibration timing.",
              "rationale": {
                "whyThisMethod": "These measurements use different data: static response and vibration timing."
              },
              "formulaSources": [
                {
                  "label": "Module 2: Free vibration",
                  "note": "Two ways to obtain stiffness: the force-deflection slope and the mass-spring natural frequency."
                },
                {
                  "label": "Module 3: Energy method",
                  "note": "The effective mass correction for a uniform spring in a dynamic measurement."
                },
                {
                  "label": "Module 5: Viscous damping",
                  "note": "Correct the measured frequency when damping is not negligible."
                }
              ],
              "id": "gmd24u1q3-s1"
            },
            {
              "title": "Use forced response and geometry",
              "content": "**Method 3: Harmonic force test.** Apply a sinusoidal force with known amplitude and sweep the frequency. Fit the $X/F_0$ curve to a forced vibration model. If you use the response peak for a constant force amplitude, correct for damping:\n\n$$\\omega_{\\mathrm{res}}=\\omega_n\\sqrt{1-2\\zeta^2},\\qquad k=\\frac{m_{\\mathrm{eq}}\\omega_{\\mathrm{res}}^2}{1-2\\zeta^2}.$$\n\nThis peak formula requires $\\zeta<1/\\sqrt2$ and a fixed force amplitude.\n\n**Method 4: Calculate from geometry and material.** For a close-coiled helical spring made from round wire,\n\n$$k\\approx\\frac{Gd^4}{8D^3N_a}.$$\n\n$G$ is the shear modulus, $d$ the wire diameter, $D$ the mean coil diameter, and $N_a$ the number of active coils. Do not use the outside diameter for $D$.\n\nAdditional reference: [Applied Mechanics, Springs section, Jönköping University](https://mechanics.ju.se/MachineElements/springs.html).",
              "hint": "Dynamic and geometric methods provide checks against the static test result.",
              "rationale": {
                "whyThisMethod": "Dynamic and geometric methods provide checks against the static test result."
              },
              "formulaSources": [
                {
                  "label": "Module 7: Harmonic forced vibration",
                  "note": "Derive the response peak frequency from the amplitude function; correct it for damping before using it to find stiffness."
                },
                {
                  "label": "Jönköping University: Applied Mechanics, §10.16 Springs",
                  "note": "The helical spring formula $k=Gd^4/(8D^3n)$ appears in Equation (10.16.9), under “The spring rate from the torsion of the wire”. This source describes a general method; the course folder does not include it as a lab module."
                }
              ],
              "id": "gmd24u1q3-s2"
            },
            {
              "title": "Read the amplitude decay pattern",
              "content": "With **viscous damping**, the damping force is proportional to velocity. Peaks on the same side follow\n\n$$X_n=X_0e^{-n\\delta}.$$\n\nThe ratio $X_n/X_{n+1}$ stays nearly constant. A plot of log amplitude against cycle number is close to a straight line.\n\nWith **Coulomb damping**, the ideal friction magnitude stays nearly constant and opposes velocity. While the body still slides, the amplitude decreases by about $4F_c/k$ per full cycle. The peak difference stays nearly constant, and the body can stop in a finite time.\n\nMeasure several peaks. Real data may contain a mix of both damping types rather than one pure model.",
              "hint": "Compare peak ratios and differences to distinguish decay patterns.",
              "rationale": {
                "whyThisMethod": "Compare peak ratios and differences to distinguish decay patterns.",
                "commonPitfall": "The decrease 2Fc/k applies to half a cycle, not a full cycle."
              },
              "formulaSources": [
                {
                  "label": "Module 5: Viscous damping",
                  "note": "Viscous damping produces an exponential amplitude envelope."
                },
                {
                  "label": "Module 6.2: Coulomb damping",
                  "note": "Coulomb damping produces a fixed amplitude decrease per half cycle and can stop at a nonzero displacement."
                }
              ],
              "id": "gmd24u1q3-s3"
            },
            {
              "title": "Separate system properties from the way you release it",
              "content": "For a linear undamped system, $\\omega_n=\\sqrt{k/m}$. Initial conditions set the amplitude and phase, not the natural frequency.\n\nFor example, release the same mass from $1$ cm or $2$ cm. If the spring stays linear, both motions have the same period but different amplitudes.\n\nIf frequency changes as the initial amplitude grows, check the assumptions: the spring may be nonlinear, contact may change, or the motion angle may be too large. With linear viscous damping, $\\omega_d$ also stays fixed when $m,k,c$ stays fixed.",
              "hint": "Initial conditions select a solution from the same model; they do not change the model coefficients.",
              "rationale": {
                "whyThisMethod": "Initial conditions select a solution from the same model; they do not change the model coefficients."
              },
              "formulaSources": [
                {
                  "label": "Module 2: Free vibration",
                  "note": "Initial conditions set the sine and cosine coefficients in the linear undamped model."
                },
                {
                  "label": "Module 5: Viscous damping",
                  "note": "Initial conditions set the damped response coefficients; system parameters still set the characteristic roots."
                }
              ],
              "id": "gmd24u1q3-s4"
            }
          ],
          "finalAnswer": "Four approaches: static testing, free vibration, harmonic forcing, and geometry and material properties. Viscous damping gives a fixed peak ratio; ideal Coulomb damping gives a fixed peak difference while sliding. Initial conditions do not change the natural frequency of a linear model.",
          "takeaway": "State the data you measure and each method's assumptions. A method name alone does not explain how to obtain stiffness.",
          "simulation": {
            "title": "Mass-spring test model and free-body diagram",
            "caption": "Example model for the mass-spring method; the parameters are not exam data. Displacement x is positive downward from static equilibrium. The FBD distinguishes weight, total spring force, and inertia force.",
            "params": [
              {
                "label": "Initial displacement",
                "key": "amplitude"
              }
            ]
          }
        },
        "gmd-coulomb-practice": {
          "title": "Practice: determine when the motion stops",
          "tags": [
            "friction",
            "data model"
          ],
          "intro": "These original exercises build your skills with force signs and stopping limits. Reference: [Module 6-2: Friction Damping, pp. 2 to 6](https://drive.google.com/file/d/1A8EZhJS7Si8gUhHk0hFebhCg1RKM236_/view).",
          "questions": [
            {
              "prompt": "At a turning point, $|kx|<\\mu_sN$. What happens if there is no further disturbance?",
              "explanation": "The static friction limit determines whether the next motion branch can start.",
              "options": [
                {
                  "label": "The mass remains at rest because static friction can balance the spring.",
                  "feedback": "Correct. Static friction adjusts to balance the spring force.",
                  "id": "gmd-coulomb-pr-q1-o1"
                },
                {
                  "label": "The mass must move because friction is zero at zero velocity.",
                  "feedback": "Static friction can be nonzero even while the body is at rest.",
                  "id": "gmd-coulomb-pr-q1-o2"
                },
                {
                  "label": "The mass must return exactly to x = 0.",
                  "feedback": "The stopping position can lie anywhere within the range that static friction can hold.",
                  "id": "gmd-coulomb-pr-q1-o3"
                }
              ],
              "id": "gmd-coulomb-pr-q1"
            },
            {
              "prompt": "Peaks on the same side shrink by 8 mm per cycle. In the ideal Coulomb model, what is $F_c/k$?",
              "explanation": "Distinguish the difference between peaks on the same side from the difference in magnitudes of opposite turning points.",
              "options": [
                {
                  "label": "$8\\,\\text{mm}$",
                  "feedback": "The decrease over one cycle is four times Fc/k.",
                  "id": "gmd-coulomb-pr-q2-o1"
                },
                {
                  "label": "$4\\,\\text{mm}$",
                  "feedback": "This value divides by two, but peaks on the same side are a full cycle apart.",
                  "id": "gmd-coulomb-pr-q2-o2"
                },
                {
                  "label": "$2\\,\\text{mm}$",
                  "feedback": "Correct. 4Fc/k = 8 mm.",
                  "id": "gmd-coulomb-pr-q2-o3"
                }
              ],
              "id": "gmd-coulomb-pr-q2"
            },
            {
              "prompt": "The body is on the right and moving left. Which way do the spring force and friction act?",
              "explanation": "The two forces can oppose each other along part of the path.",
              "options": [
                {
                  "label": "Both act left.",
                  "feedback": "Friction opposes the leftward velocity, so it acts right.",
                  "id": "gmd-coulomb-pr-q3-o1"
                },
                {
                  "label": "Spring left, friction right.",
                  "feedback": "Correct. The spring opposes displacement, and friction opposes motion.",
                  "id": "gmd-coulomb-pr-q3-o2"
                },
                {
                  "label": "Spring right, friction left.",
                  "feedback": "Both signs are reversed for the stated conditions.",
                  "id": "gmd-coulomb-pr-q3-o3"
                }
              ],
              "id": "gmd-coulomb-pr-q3"
            }
          ],
          "guidedTasks": [
            {
              "title": "Do not continue the amplitude past zero",
              "prompt": "The model gives turning point magnitudes of 20 mm, then 8 mm, with a static holding range up to 10 mm.",
              "workSample": "A classmate subtracts another 12 mm from 8 mm, gets −4 mm, and continues the oscillation.",
              "question": {
                "prompt": "What should they check first?",
                "explanation": "The amplitude decrease formula applies only to motion branches that actually occur.",
                "options": [
                  {
                    "label": "Change −4 mm to +4 mm and continue.",
                    "feedback": "Taking the absolute value does not fix a motion branch that can no longer start.",
                    "id": "gmd-coulomb-guided-q-o1"
                  },
                  {
                    "label": "Remove friction at small amplitudes.",
                    "feedback": "Static friction determines the final stage of motion.",
                    "id": "gmd-coulomb-guided-q-o2"
                  },
                  {
                    "label": "Stop the motion at 8 mm because it lies within the static holding range.",
                    "feedback": "Correct. The spring is too weak to restart motion.",
                    "id": "gmd-coulomb-guided-q-o3"
                  }
                ]
              },
              "id": "gmd-coulomb-guided"
            }
          ],
          "essayTasks": [
            {
              "title": "Choose a model from two records",
              "prompt": "Record A has peaks on the same side of 32, 24, 16, and 8 mm. Record B has peaks on the same side of 32, 16, 8, and 4 mm. Both periods stay nearly constant. Choose the best initial damping model for each record, explain the pattern you use, and plan further checks. For A with $k=200\\,\\text{N/m}$, estimate $F_c$. Do not treat these data as conclusive proof of a single model.",
              "sections": [
                "Known and find",
                "Assumptions and model",
                "Analysis",
                "Results and checks"
              ],
              "hints": [
                "Compare peak differences and peak ratios.",
                "Coulomb damping gives a decrease of $4F_c/k$ per cycle; viscous damping gives a fixed peak ratio.",
                "State a tentative model, check its parameters against other data, then discuss noise and possible mixed damping."
              ],
              "rubric": [
                {
                  "label": "Data pattern",
                  "fullCredit": "States that A has a fixed difference of 8 mm and B has a fixed ratio of 2.",
                  "commonPartialError": "Only states that both records decay.",
                  "id": "gmd-coulomb-essay-rubric-1"
                },
                {
                  "label": "Model selection",
                  "fullCredit": "Chooses Coulomb damping for A and viscous damping for B with sound physical reasons.",
                  "commonPartialError": "Chooses from the period alone.",
                  "id": "gmd-coulomb-essay-rubric-2"
                },
                {
                  "label": "Parameter estimate",
                  "fullCredit": "Uses the decrease per cycle and obtains Fc = 0.4 N.",
                  "commonPartialError": "Uses a factor of two for peaks on the same side.",
                  "id": "gmd-coulomb-essay-rubric-3"
                },
                {
                  "label": "Limits of the conclusion",
                  "fullCredit": "Checks more peaks, noise, external forces, and possible mixed models.",
                  "commonPartialError": "Claims that four points conclusively prove one damping law.",
                  "id": "gmd-coulomb-essay-rubric-4"
                }
              ],
              "verifiedOutline": "A has a fixed difference $8\\,\\text{mm}$, making Coulomb damping the initial model. From $4F_c/k=0{,}008\\,\\text{m}$, $F_c=200(0{,}008)/4=0{,}4\\,\\text{N}$. B has a fixed ratio of two, consistent with viscous damping with $\\delta=\\ln2$ and $\\zeta\\approx0{,}10965$. A nearly constant period does not distinguish them. Check more peaks well above the noise, confirm that the external force has stopped, and test whether the pattern changes at small amplitudes. The data may contain both viscous and Coulomb damping.",
              "id": "gmd-coulomb-essay"
            }
          ]
        }
      }
    },
    "gmd-harmonic": {
      "title": "Harmonic forcing and phase",
      "items": {
        "gmd-harmonic-material": {
          "title": "Connect force, frequency, and phase",
          "tags": [
            "forced vibration",
            "resonance",
            "phase"
          ],
          "examHook": {
            "prompt": "The same force produces different amplitudes at two rotational speeds. How do you choose the formula and interpret the response phase?",
            "targetOutcome": "You can separate the transient from the steady-state response, calculate amplitude and phase, and assess the effects of damping and resonance."
          },
          "keyFormula": {
            "label": "Steady-state response amplitude under harmonic force",
            "note": "The frequency ratio compares the forcing frequency with the natural frequency. Use force amplitude, not its RMS value."
          },
          "body": "As a periodic force keeps acting, the system keeps receiving energy. The **steady-state response** is the part that repeats at the input force frequency. The initial response, or **transient**, can still accompany this part, especially when damping is small.\n\n### Example: calculate amplitude, then find phase\n\nThis learning example uses $m=2\\,\\text{kg}$, $k=200\\,\\text{N/m}$, $c=8\\,\\text{N s/m}$, and $F(t)=1\\sin(8t)\\,\\text{N}$.\n\n1. We calculate the real part of the dynamic stiffness: $k-m\\omega^2=200-2(8^2)=72\\,\\text{N/m}$.\n2. The damping term is $c\\omega=8(8)=64\\,\\text{N/m}$. These terms differ in phase, so we combine them using the square root of the sum of their squares.\n3. $X=1/\\sqrt{72^2+64^2}=0{,}01038\\,\\text{m}$. The phase lag is $\\phi=\\operatorname{atan2}(64,72)=41{,}63^\\circ$.\n\n$$\\boxed{x_{\\rm tunak}(t)=10{,}38\\sin(8t-0{,}7266)\\,\\text{mm}}$$\n\nThe static displacement is only $F_0/k=5\\,\\text{mm}$. The dynamic amplitude is larger because the forcing frequency is close to the natural frequency. This steady-state equation does not necessarily satisfy specific initial conditions. Add the homogeneous solution if the problem asks for the complete response.\n\nReference: [Module 7: Harmonic Force Excitation, pp. 3 to 16](https://drive.google.com/file/d/1pcxQsWzLbRk8D5G5KYeZ90D9Fj-K2Xwm/view).",
          "microUnits": [
            {
              "title": "Separate the two parts of the response",
              "intuition": "At the start of motion, the mass responds to both the initial conditions and the input force. With positive damping, the free part usually decays. The part sustained by the force remains.",
              "formal": "The equation is $m\\ddot x+c\\dot x+kx=F_0\\sin\\omega t$. Write $x=x_h+x_p$. The part $x_h$ satisfies the unforced equation; the part $x_p=X\\sin(\\omega t-\\phi)$ describes the steady-state response. $F_0$ is in N, and $X$ is in m.",
              "validityBounds": "Without damping, the homogeneous part does not automatically disappear. At exact undamped resonance, no steady-state response with a finite amplitude exists.",
              "decisionCheck": {
                "prompt": "An undamped system receives a sinusoidal force. Can you discard the free response just because a long time has passed?",
                "explanation": "Interpret the term steady state together with the damping assumptions and initial conditions.",
                "options": [
                  {
                    "label": "Yes, every free response must disappear.",
                    "feedback": "Without damping, the model does not remove energy from the free response.",
                    "id": "gmd-harmonic-u1-q-o1"
                  },
                  {
                    "label": "No, we need clear initial conditions or a damping mechanism.",
                    "feedback": "Correct. The free response can continue alongside the forced response.",
                    "id": "gmd-harmonic-u1-q-o2"
                  },
                  {
                    "label": "Yes, if the input frequency is nonzero.",
                    "feedback": "The input frequency does not determine whether the free response decays.",
                    "id": "gmd-harmonic-u1-q-o3"
                  }
                ]
              },
              "id": "gmd-harmonic-u1"
            },
            {
              "title": "Use the correct phase quadrant",
              "intuition": "Below the natural frequency, spring force dominates. Above it, inertia dominates. The sign change in k − mω² changes the phase quadrant.",
              "formal": "For $c>0$, use $$\\phi=\\operatorname{atan2}(c\\omega,k-m\\omega^2).$$ If $r<1$, $0<\\phi<90^\\circ$. At $r=1$, $\\phi=90^\\circ$. If $r>1$, $90^\\circ<\\phi<180^\\circ$. Displacement lags the force when both use the same sine convention.",
              "validityBounds": "Ordinary arctan can return a negative angle for r > 1. Correct the quadrant; amplitude X remains nonnegative.",
              "decisionCheck": {
                "prompt": "For r > 1, a calculator gives an arctan value of −8°. Which phase lag is appropriate?",
                "explanation": "Use atan2 so that the signs of both numerator and denominator determine the angle.",
                "options": [
                  {
                    "label": "−8° without correction.",
                    "feedback": "This value uses the wrong quadrant for a damped response above resonance.",
                    "id": "gmd-harmonic-u2-q-o1"
                  },
                  {
                    "label": "8° because we always discard the negative sign.",
                    "feedback": "Taking the absolute value does not correct the quadrant.",
                    "id": "gmd-harmonic-u2-q-o2"
                  },
                  {
                    "label": "172°.",
                    "feedback": "Correct. The second quadrant gives a phase lag of 180° − 8°.",
                    "id": "gmd-harmonic-u2-q-o3"
                  }
                ]
              },
              "id": "gmd-harmonic-u2"
            },
            {
              "title": "Distinguish r = 1 from the amplitude peak",
              "intuition": "At r = 1, the spring and inertia forces balance in the steady-state response. With damping, however, the displacement amplitude peaks slightly below that frequency.",
              "formal": "For a force with constant $F_0$, $M=X/(F_0/k)=1/\\sqrt{(1-r^2)^2+(2\\zeta r)^2}$. If $0<\\zeta<1/\\sqrt2$, $$r_{\\rm puncak}=\\sqrt{1-2\\zeta^2},\\qquad M_{\\max}=\\frac1{2\\zeta\\sqrt{1-\\zeta^2}}.$$ At $r=1$, $M=1/(2\\zeta)$.",
              "validityBounds": "This peak location applies specifically to force excitation with constant amplitude. Unbalance excitation has $F_0\\propto\\omega^2$ and a different peak in its curve.",
              "decisionCheck": {
                "prompt": "With $\\zeta=0{,}2$, does the displacement peak occur exactly at $r=1$?",
                "explanation": "Substitution gives $\\sqrt{1-2(0{,}2)^2}=0{,}9592$.",
                "options": [
                  {
                    "label": "No; $r_{\\rm puncak}\\approx0{,}959$.",
                    "feedback": "Correct. Damping shifts the displacement peak to a slightly lower frequency.",
                    "id": "gmd-harmonic-u3-q-o1"
                  },
                  {
                    "label": "Yes, always.",
                    "feedback": "That statement ignores the difference between r = 1 and the location of the curve's maximum.",
                    "id": "gmd-harmonic-u3-q-o2"
                  },
                  {
                    "label": "There is no peak because damping is positive.",
                    "feedback": "Damping limits the peak, but does not always remove it.",
                    "id": "gmd-harmonic-u3-q-o3"
                  }
                ]
              },
              "id": "gmd-harmonic-u3"
            },
            {
              "title": "Check limits before accepting a number",
              "intuition": "Frequency limits help us spot a mix-up between formulas. In slow motion, the mass approaches the static response. At high frequencies, inertia limits displacement.",
              "formal": "For constant $F_0$: $r\\to0$ gives $X\\to F_0/k$ and $\\phi\\to0$. As $\\omega\\to\\infty$, $X\\approx F_0/(m\\omega^2)$ and $\\phi\\to\\pi$. The velocity amplitude is $\\omega X$, and the acceleration amplitude is $\\omega^2X$.",
              "validityBounds": "Use amplitude, RMS, or peak-to-peak values consistently. For a sine wave, $x_{\\rm RMS}=X/\\sqrt2$ and $x_{\\rm pp}=2X$.",
              "decisionCheck": {
                "prompt": "The frequency of a constant-amplitude force rises far above the natural frequency. What is the limiting acceleration amplitude?",
                "explanation": "Identify the quantity requested: displacement, velocity, and acceleration involve different frequency factors.",
                "options": [
                  {
                    "label": "It always tends to zero, just like displacement.",
                    "feedback": "Acceleration includes a factor of ω²; small displacement does not imply small acceleration.",
                    "id": "gmd-harmonic-u4-q-o1"
                  },
                  {
                    "label": "It approaches $F_0/m$.",
                    "feedback": "Correct. $\\omega^2X\\approx F_0/m$.",
                    "id": "gmd-harmonic-u4-q-o2"
                  },
                  {
                    "label": "It is always infinite.",
                    "feedback": "For constant F0, inertia limits the acceleration amplitude to a finite value.",
                    "id": "gmd-harmonic-u4-q-o3"
                  }
                ]
              },
              "id": "gmd-harmonic-u4"
            }
          ],
          "checkpoints": [
            "I distinguish the complete response from the steady-state response.",
            "I check the phase quadrant.",
            "I check whether the input force is constant or depends on speed."
          ],
          "simulation": {
            "title": "Harmonic amplitude and phase",
            "caption": "Sample values for exploration; the drawing follows the system layout. FBD arrows show reference directions, not force magnitudes.",
            "params": [
              {
                "label": "Frequency ratio r",
                "key": "ratio"
              },
              {
                "label": "Damping ratio ζ",
                "key": "zeta"
              }
            ]
          }
        },
        "gmd-2023-uts2-1": {
          "title": "Forced pendulum and wall force",
          "source": "Midterm 2 2023 · Problem 1",
          "exam": {
            "term": "Midterm 2"
          },
          "statement": "A mass $0.1\\,\\text{kg}$ hangs from a massless rod of length $0.5\\,\\text{m}$. A damper $c=0.2\\,\\text{N s/m}$ and harmonic force act at $L/4$; a spring $k=0.8\\,\\text{N/m}$ acts at $L/2$. Find the steady-state response, the frequency of peak amplitude, and the combined spring and damper force on the wall.",
          "given": [
            "$m=0.1\\,\\text{kg},\\ L=0.5\\,\\text{m},\\ c=0.2\\,\\text{N s/m},\\ k=0.8\\,\\text{N/m}$.",
            "For part (e): $F_0=10\\,\\text{N},\\ \\omega=10\\,\\text{rad/s}$.",
            "Source limit: $|\\theta|<0.1\\,\\text{rad}$. Numerical values use $g=9.81\\,\\text{m/s}^2$."
          ],
          "asked": "(a) FBD. (b) Equation of motion. (c) Steady-state response. (d) $\\omega_{\\mathrm{res}}$. (e) Amplitude $F_T$.",
          "assumptions": [
            "A rigid massless rod, small angles, and viscous damping.",
            "The wall force in part (e) includes only the spring and damper forces, as the problem states. It does not include the hinge reaction."
          ],
          "sourceNotes": [
            "The source does not specify g. The calculation uses 9.81 m/s² and shows the effect of choosing g=10.",
            "The force data in part (e) give a linear-model angle of about 0.638 rad, above the 0.1 rad limit. The numerical result is a formal linear-model result, rather than a prediction that satisfies all assumptions."
          ],
          "steps": [
            {
              "title": "Write the moment of each force",
              "content": "Take the angle to the right as positive. The spring moves by $(L/2)\\theta$; the damper attachment moves with velocity $(L/4)\\dot\\theta$. Draw the spring and damping forces to the left, weight downward, the hinge reactions, and the tangential inertia force $-mL\\ddot\\theta$.\n\nWrite the signed moment balance with zero on one side:\n\n$$F_0\\frac L4\\sin\\omega t-c\\left(\\frac L4\\right)^2\\dot\\theta-k\\left(\\frac L2\\right)^2\\theta-mgL\\theta-mL^2\\ddot\\theta=0.$$\n\nDefine $I=mL^2$, $C=cL^2/16$, $K=kL^2/4+mgL$, and $M_0=F_0L/4$.",
              "hint": "Force and moment are different quantities; each force needs its moment arm.",
              "rationale": {
                "whyThisMethod": "Force and moment are different quantities; each force needs its moment arm."
              },
              "formulaSources": [
                {
                  "label": "Midterm 2 Problems, 2023",
                  "note": "Geometry and harmonic-force location on the pendulum in problem 1."
                },
                {
                  "label": "Module 2: Free vibration",
                  "note": "Gravitational and spring moments about the pivot for small angles."
                },
                {
                  "label": "Module 5: Viscous damping",
                  "note": "The damper force follows the velocity of its attachment point."
                }
              ],
              "id": "gmd23u2q1-s1"
            },
            {
              "title": "Identify the rotational model",
              "content": "The equation becomes\n\n$$I\\ddot\\theta+C\\dot\\theta+K\\theta=M_0\\sin\\omega t.$$\n\nWith $g=9.81\\,\\text{m/s}^2$:\n\n$$I=0.025\\,\\text{kg m}^2,\\quad C=0.003125\\,\\text{N m s/rad},\\quad K=0.5405\\,\\text{N m/rad}.$$\n\n$$\\omega_n=\\sqrt{K/I}=4.64973\\,\\text{rad/s},\\qquad\\zeta=\\frac{C}{2\\sqrt{IK}}=0.0134416.$$\n\nThe gravitational term $mgL=0.4905$ is larger than the spring term $0.05$. Omitting gravity would change the result greatly.",
              "hint": "Use the three rotational coefficients to include the geometry consistently.",
              "rationale": {
                "whyThisMethod": "Use the three rotational coefficients to include the geometry consistently."
              },
              "formulaSources": [
                {
                  "label": "Module 5: Viscous damping",
                  "note": "Derived from the rotational equation using inertia and the rotational damping and stiffness coefficients."
                }
              ],
              "id": "gmd23u2q1-s2"
            },
            {
              "title": "Find the steady-state response and phase",
              "content": "The steady-state response has the same frequency as the force, but a different amplitude and phase:\n\n$$\\boxed{\\theta_{\\mathrm{ss}}(t)=\\Theta\\sin(\\omega t-\\phi)}.$$\n\n$$\\Theta=\\frac{M_0}{\\sqrt{(K-I\\omega^2)^2+(C\\omega)^2}},\\qquad \\phi=\\operatorname{atan2}(C\\omega,K-I\\omega^2).$$\n\nThe function $\\operatorname{atan2}$ keeps the phase in the correct quadrant. The complete response also includes transient motion, but part (c) asks only for the steady state.",
              "hint": "Use a harmonic form because the linear model receives a single sinusoidal force.",
              "rationale": {
                "whyThisMethod": "Use a harmonic form because the linear model receives a single sinusoidal force.",
                "commonPitfall": "Ordinary arctan can give an incorrect negative phase when the forcing frequency exceeds the natural frequency."
              },
              "formulaSources": [
                {
                  "label": "Module 7: Harmonic forced vibration",
                  "note": "Steady-state response amplitude and phase; the signs of the real and imaginary parts determine the phase quadrant."
                }
              ],
              "id": "gmd23u2q1-s3"
            },
            {
              "title": "Find the frequency of peak amplitude",
              "content": "For a constant force amplitude $F_0$, maximize $\\Theta$ by minimizing its denominator. Take the derivative of $(K-I\\omega^2)^2+C^2\\omega^2$ using $\\omega$ as the variable.\n\n$$-4I\\omega(K-I\\omega^2)+2C^2\\omega=0.$$\n\nThe positive root gives\n\n$$\\boxed{\\omega_{\\mathrm{res}}=\\sqrt{\\frac KI-\\frac{C^2}{2I^2}}=\\omega_n\\sqrt{1-2\\zeta^2}=4.64889\\,\\text{rad/s}}.$$\n\nA peak at a positive frequency exists if $\\zeta<1/\\sqrt2$, and that condition holds here.",
              "hint": "With damping, the frequency of peak amplitude is not exactly the natural frequency.",
              "rationale": {
                "whyThisMethod": "With damping, the frequency of peak amplitude is not exactly the natural frequency."
              },
              "formulaSources": [
                {
                  "label": "Module 7: Harmonic forced vibration",
                  "note": "Derived by finding the frequency that minimizes the amplitude denominator: $\\omega_r=\\omega_n\\sqrt{1-2\\zeta^2}$ for $\\zeta<1/\\sqrt2$."
                }
              ],
              "id": "gmd23u2q1-s4"
            },
            {
              "title": "Add the wall forces as phasors",
              "content": "In part (e), $M_0=10(0.5/4)=1.25\\,\\text{N m}$, so\n\n$$\\Theta=\\frac{1.25}{\\sqrt{(0.5405-0.025\\cdot10^2)^2+(0.003125\\cdot10)^2}}=0.637837\\,\\text{rad}.$$\n\nThe spring-force amplitude is $k(L/2)\\Theta$; the damper-force amplitude is $c(L/4)\\omega\\Theta$. Their phase difference is $90^\\circ$:\n\n$$\\boxed{F_T=\\Theta\\sqrt{\\left(k\\frac L2\\right)^2+\\left(c\\omega\\frac L4\\right)^2}=0.204207\\,\\text{N}}.$$\n\nWe are adding forces, not moments. The arms $L/2$ and $L/4$ in this formula come only from the attachment-point displacements.",
              "hint": "Spring force follows position, while damping force follows velocity.",
              "rationale": {
                "whyThisMethod": "Spring force follows position, while damping force follows velocity.",
                "commonPitfall": "Do not add the two force amplitudes directly; their peaks do not occur together."
              },
              "formulaSources": [
                {
                  "label": "Module 9: Vibration isolation",
                  "note": "The spring and damper forces differ in phase by a quarter-period, so we add their amplitudes as phasors."
                },
                {
                  "label": "Midterm 2 Problems, 2023",
                  "note": "The requested force acts on the wall through the spring and damper, with the arms shown in problem 1."
                }
              ],
              "id": "gmd23u2q1-s5"
            },
            {
              "title": "Check the source's angle limit",
              "content": "The model gives an angle of $0.637837\\,\\text{rad}\\approx36.55^\\circ$, while the problem requires an angle below $0.1\\,\\text{rad}$. Therefore, the value in part (e) **does not satisfy the small-angle assumption**.\n\nAt the same frequency, the linear model satisfies the limit if the force amplitude is below about\n\n$$F_{0,\\max}=10\\frac{0.1}{0.637837}\\approx1.56780\\,\\text{N}.$$\n\nUsing $g=10\\,\\text{m/s}^2$ gives the formal results $\\Theta=0.640943\\,\\text{rad}$ and $F_T=0.205202\\,\\text{N}$; the model-limit problem remains.",
              "hint": "Check a calculated result against the initial assumptions as well as its units.",
              "rationale": {
                "whyThisMethod": "Check a calculated result against the initial assumptions as well as its units."
              },
              "formulaSources": [
                {
                  "label": "Module 7: Harmonic forced vibration",
                  "note": "Calculate the amplitude with the linear model, then compare it with the small-angle approximation limit."
                },
                {
                  "label": "Midterm 2 Problems, 2023",
                  "note": "The small-motion limit in problem 1 restricts the physical meaning of the large-amplitude result. This check forms part of the solution analysis."
                }
              ],
              "id": "gmd23u2q1-s6"
            }
          ],
          "finalAnswer": "$$\\boxed{\\omega_{\\mathrm{res}}=4.64889\\,\\text{rad/s},\\qquad F_T=0.204207\\,\\text{N}}$$ The calculation uses $g=9.81\\,\\text{m/s}^2$. Part (e) gives only a formal result: $\\Theta=0.637837\\,\\text{rad}$ exceeds the source's angle limit.",
          "takeaway": "Geometry changes the moment coefficients; checking the angle tells us whether we can still trust the model's numerical result.",
          "simulation": {
            "title": "Pendulum with spring and damper",
            "caption": "FBD arrows show reference directions. The graph and motion use the same time; motion is magnified only for display.",
            "params": [
              {
                "label": "Frequency ratio r",
                "key": "ratio"
              }
            ]
          }
        },
        "2025-uts2-q4": {
          "title": "Read two periods and the phase above resonance",
          "source": "Midterm 2 2025 · Problem 4 · 20%",
          "exam": {
            "term": "Midterm 2"
          },
          "statement": "A tap-test plot shows a decaying response. The arrow $67\\,\\mathrm{ms}$ extends from one positive peak to the second positive peak after it, so it spans **two periods**.\n\n**(a)** Estimate the damped natural frequency in Hz for very small damping. **(b)** Calculate the motor's critical speed in rpm. **(c)** Explain the displacement phase relative to the force when the operating frequency exceeds the natural frequency.",
          "given": [
            "$2T_d=67\\,\\mathrm{ms}=0.067\\,\\mathrm s$.",
            "Damping is very small; the excitation force acts once per motor revolution."
          ],
          "asked": "$f_d$, critical speed, and the limits and meaning of the phase difference above the natural frequency.",
          "assumptions": [
            "One rotor revolution produces one cycle of unbalance force.",
            "A linear single-degree-of-freedom model with very small positive damping.",
            "The 67 ms reading covers two peak intervals in the figure, rather than one."
          ],
          "sourceNotes": [
            "For finite damping, the phase above the natural frequency is not exactly 180° at every frequency. The value 180° is the undamped-model limit or an approximation far above resonance."
          ],
          "simulation": {
            "title": "Count two periods within 67 ms",
            "caption": "Sample values for exploration; the drawing follows the system layout. FBD arrows show reference directions, not force magnitudes."
          },
          "simulations": [
            {
              "title": "Phase above the natural frequency",
              "caption": "Sample values for exploration; the drawing follows the system layout. FBD arrows show reference directions, not force magnitudes.",
              "params": [
                {
                  "label": "Frequency ratio r",
                  "key": "ratio"
                }
              ],
              "id": "2025-uts2-q4-phase-visual"
            }
          ],
          "steps": [
            {
              "title": "Count the peak intervals",
              "content": "One positive peak lies between the two marked peaks. The arrow therefore spans two peak-to-peak intervals.\n\n$$2T_d=67\\,\\mathrm{ms}\\quad\\Rightarrow\\quad T_d=33.5\\,\\mathrm{ms}=0.0335\\,\\mathrm s.$$\n\nWe count **intervals**, rather than peaks. Three peaks in the same direction bound two period intervals.",
              "rationale": {
                "whyThisMethod": "A period measures the time needed to return to the same phase. Counting intervals between same-direction peaks prevents us from mistaking the arrow length for one cycle."
              },
              "checkpoint": {
                "prompt": "The arrow includes three positive peaks, counting both ends. How many periods does it span?",
                "options": [
                  {
                    "label": "Two periods.",
                    "feedback": "There are two intervals between peaks.",
                    "id": "2025-uts2-q4-period-a"
                  },
                  {
                    "label": "Three periods.",
                    "feedback": "The number of peaks differs from the number of intervals.",
                    "id": "2025-uts2-q4-period-1"
                  },
                  {
                    "label": "One period.",
                    "feedback": "There is still one same-direction peak in the middle.",
                    "id": "2025-uts2-q4-period-2"
                  }
                ]
              },
              "formulaSources": [
                {
                  "label": "Midterm 2 Problems, 2025",
                  "note": "The plot in problem 4 shows a 67 ms interval spanning two periods. Counting these intervals is an analysis of the source plot."
                }
              ],
              "id": "2025-uts2-q4-s1"
            },
            {
              "title": "Convert the period to Hz and rpm",
              "content": "Frequency in Hz counts cycles per second:\n\n$$f_d=\\frac1{T_d}=\\frac2{0.067}=29.8507\\,\\mathrm{Hz}.$$\n\nBecause damping is very small, $f_n\\approx f_d$. For one force cycle per motor revolution:\n\n$$n_{\\mathrm{critical}}\\approx60f_n=60(29.8507)=1791.04\\,\\mathrm{rpm}.$$\n\nReport about $29.9\\,\\mathrm{Hz}$ and $1790\\,\\mathrm{rpm}$, consistent with the plot's precision. With finite damping, the amplitude peak can shift slightly from the natural frequency.",
              "rationale": {
                "whyThisMethod": "One minute contains 60 seconds; multiplying by 60 converts revolutions per second to revolutions per minute.",
                "commonPitfall": "Using 67 ms as one period gives a frequency and rpm that are half the correct values."
              },
              "formulaSources": [
                {
                  "label": "Module 2: Free vibration",
                  "note": "The relation between period, hertz, and angular frequency; revolutions per minute equal 60 times the frequency in hertz."
                },
                {
                  "label": "Module 5: Viscous damping",
                  "note": "The damped frequency approaches the natural frequency when the damping ratio is very small."
                },
                {
                  "label": "Midterm 2 Problems, 2025",
                  "note": "The time shown in the plot for problem 4 provides the basis for the frequency estimate."
                }
              ],
              "id": "2025-uts2-q4-s2"
            },
            {
              "title": "Keep the correct phase quadrant",
              "content": "For a force $F_0\\sin\\omega t$, the steady-state response is $x=X\\sin(\\omega t-\\phi)$. With $r=\\omega/\\omega_n$:\n\n$$\\phi=\\operatorname{atan2}(2\\zeta r,1-r^2).$$\n\nIf $r>1$ and $\\zeta>0$, the denominator $1-r^2$ is negative, so $90^\\circ<\\phi<180^\\circ$. At $r=1$, the phase is exactly $90^\\circ$. If $\\zeta\\to0$ for constant $r>1$, the phase approaches $180^\\circ$.\n\nThus, a short exam answer is **about 180° under the zero-damping approximation**. The key limit is that near resonance, with finite damping, the phase has not yet reached 180°.",
              "rationale": {
                "whyThisMethod": "Atan2 accounts for the signs of both dynamic-stiffness components.",
                "whyNotAlternative": "Taking arctan of the ratio alone can select the wrong quadrant when r>1.",
                "commonPitfall": "Even very small damping can affect the phase when r is very close to 1."
              },
              "formulaSources": [
                {
                  "label": "Module 7: Harmonic forced vibration",
                  "note": "Harmonic-force response phase, the value of 90° at the natural frequency, and the limit of 180° at high frequencies. The atan2 function preserves the phase quadrant."
                }
              ],
              "id": "2025-uts2-q4-s3"
            },
            {
              "title": "Connect phase with the direction of motion",
              "content": "In the limit $\\phi=180^\\circ$, $x(t)=-X\\sin\\omega t$. When the force reaches its positive peak, displacement reaches its negative peak. **Displacement is opposite in phase to the force**.\n\nThis condition does not mean that the mass always moves against the force. Velocity and acceleration differ in phase from displacement. Far above resonance, inertia dominates: $m\\ddot x\\approx F$, so acceleration approaches an in-phase relation with the force, while displacement has the opposite phase.",
              "rationale": {
                "whyThisMethod": "The calculated phase difference relates force to displacement. Differentiating displacement to obtain velocity and acceleration prevents us from confusing phase with the direction of motion at every instant.",
                "commonPitfall": "Displacement opposite in phase to the force does not mean acceleration also has the opposite phase."
              },
              "formulaSources": [
                {
                  "label": "Module 7: Harmonic forced vibration",
                  "note": "At very high frequencies, the inertia term dominates and displacement is opposite in phase to the force."
                },
                {
                  "label": "Module 2: Free vibration",
                  "note": "In harmonic motion, acceleration is opposite in phase to displacement. Combining these two relations gives the result for acceleration."
                }
              ],
              "id": "2025-uts2-q4-s4"
            }
          ],
          "finalAnswer": "$$\\boxed{T_d=0.0335\\,\\mathrm s,\\quad f_d\\approx29.8507\\,\\mathrm{Hz},\\quad n_{\\mathrm{critical}}\\approx1791\\,\\mathrm{rpm}.}$$\n\nFor positive damping and $r>1$, $90^\\circ<\\phi<180^\\circ$. The undamped approximation gives $\\phi=180^\\circ$, so displacement is opposite in phase to the force.",
          "takeaway": "Count peak intervals carefully. The phase approaches 180° above resonance, but that approximation requires the right conditions."
        },
        "2025-uas-q2": {
          "title": "Two-radius pulley under harmonic forcing",
          "source": "Final exam 2025 · Problem 2 · 30%",
          "exam": {
            "term": "Final exam"
          },
          "statement": "A mass $m$ moves vertically on a cable wrapped around a pulley's outer radius $2r$. The pulley has inertia $J_O$ and a fixed center. A spring $k_2$ connects at the inner radius $r$. A spring $k_1$ and damper $c$ connect the mass to the floor. A force $F_0\\sin\\omega t$ acts downward on the mass.\n\nTake $x$ as positive downward from equilibrium. **(a)** Draw the dynamic FBD. **(b)** Derive the equation of motion. **(c)** Find the steady-state response $x(t)$. **(d)** Find the amplitude of the floor force through $k_1$ and $c$.",
          "given": [
            "Mass-cable radius $2r$; side-spring radius $r$.",
            "Pulley inertia $J_O$; mass $m$; springs $k_1,k_2$; damper $c$.",
            "Harmonic force $F(t)=F_0\\sin\\omega t$."
          ],
          "asked": "Equivalent mass and stiffness in x, steady-state response, and the force through k1 and c.",
          "assumptions": [
            "The cable is taut, massless, inextensible, and does not slip on the pulley.",
            "The pulley center stays fixed; the shaft is frictionless. All elements are linear.",
            "The coordinate measures displacement from static equilibrium.",
            "The force requested in part (d) passes only through k1 and c; it excludes the pulley supports and k2."
          ],
          "sourceNotes": [
            "The problem gives no numerical component values. The solution is fully symbolic; simulation numbers serve only as examples."
          ],
          "simulation": {
            "title": "Stepped pulley with harmonic force",
            "caption": "Sample values for exploration; the drawing follows the system layout. FBD arrows show reference directions, not force magnitudes.",
            "params": [
              {
                "label": "Frequency ratio r",
                "key": "ratio"
              }
            ]
          },
          "steps": [
            {
              "title": "Relate the motion at the two radii",
              "content": "Take pulley rotation $\\psi$ as positive clockwise. The mass cable sits at radius $2r$, so its motion relation is:\n\n$$x=2r\\psi,\\qquad\\psi=\\frac{x}{2r}.$$\n\nThe spring $k_2$ connects at radius $r$, so its change in length is $u=r\\psi=x/2$. The side spring moves only half as far as the mass.",
              "rationale": {
                "whyThisMethod": "Both cables follow the same pulley rotation, but their radii differ. Writing each cable's arc length gives the displacement ratio needed before calculating equivalent force and inertia."
              },
              "checkpoint": {
                "prompt": "The mass moves downward by x. How much does the length of spring k2 change?",
                "options": [
                  {
                    "label": "$x/2$.",
                    "feedback": "The ratio of the spring radius to the mass-cable radius is r/(2r).",
                    "id": "2025-uas-q2-radius-a"
                  },
                  {
                    "label": "$2x$.",
                    "feedback": "This value reverses the radius ratio.",
                    "id": "2025-uas-q2-radius-1"
                  },
                  {
                    "label": "$x$.",
                    "feedback": "The two cables sit at different radii.",
                    "id": "2025-uas-q2-radius-2"
                  }
                ]
              },
              "formulaSources": [
                {
                  "label": "2025 Final Exam",
                  "note": "In the figure for problem 2, the mass cable acts at radius 2r, while the second spring's cable acts at radius r."
                },
                {
                  "label": "Module 3: Energy method",
                  "note": "Derived from the no-slip cable constraint; the displacement ratio follows the radius ratio."
                }
              ],
              "id": "2025-uas-q2-s1"
            },
            {
              "title": "Separate the mass and pulley FBDs",
              "content": "On the mass, the downward dynamic force is $F(t)$. Spring force $k_1x$, damper force $c\\dot x$, and dynamic cable tension $T$ oppose it. Add the inertia force $-m\\ddot x$:\n\n$$F(t)-k_1x-c\\dot x-T-m\\ddot x=0.$$\n\nOn the pulley, tension $T$ produces torque $2rT$. The side spring produces an opposing torque $k_2ur$. Add the inertia couple $-J_O\\ddot\\psi$:\n\n$$2rT-k_2ur-J_O\\ddot\\psi=0.$$\n\nBoth dynamic balances already exclude the static tension that supports the weight.",
              "rationale": {
                "whyThisMethod": "Separating the bodies makes cable tension a connecting force that we can eliminate correctly.",
                "commonPitfall": "The pulley's moment of inertia does not give an added mass of J/r; the final divisor is a squared radius."
              },
              "formulaSources": [
                {
                  "label": "Module 1: Introduction",
                  "note": "Write the mass force balance and pulley moment balance separately before eliminating cable tension."
                },
                {
                  "label": "2025 Final Exam",
                  "note": "The cable, spring, and damper locations and the coordinate direction follow the figure in problem 2."
                }
              ],
              "id": "2025-uas-q2-s2"
            },
            {
              "title": "Eliminate cable tension",
              "content": "Substitute $u=x/2$ and $\\ddot\\psi=\\ddot x/(2r)$ into the pulley balance:\n\n$$T=\\frac{k_2}{4}x+\\frac{J_O}{4r^2}\\ddot x.$$\n\nSubstituting into the mass equation gives:\n\n$$\\left(m+\\frac{J_O}{4r^2}\\right)\\ddot x+c\\dot x+\\left(k_1+\\frac{k_2}{4}\\right)x=F_0\\sin\\omega t.$$\n\nTherefore, $m_e=m+J_O/(4r^2)$ and $k_e=k_1+k_2/4$. We can check $k_2/4$ using the energy $\\tfrac12k_2(x/2)^2$.",
              "rationale": {
                "whyThisMethod": "Cable tension is an internal force between the mass and pulley. Finding it from the rotational balance and substituting it into the mass balance retains the side-spring effect and pulley acceleration.",
                "whyNotAlternative": "Using only the static tension that supports the weight would omit the tension changes during vibration."
              },
              "hint": "After finding T from the pulley, substitute it into the mass balance.",
              "formulaSources": [
                {
                  "label": "Module 3: Energy method",
                  "note": "Derived by expressing the pulley's rotational energy and the mass's translational energy through one coordinate."
                },
                {
                  "label": "Module 4: Equivalent systems",
                  "note": "The squared displacement ratio determines the second spring's stiffness as expressed at the mass."
                }
              ],
              "id": "2025-uas-q2-s3"
            },
            {
              "title": "Find the steady-state response",
              "content": "For this equivalent model, write:\n\n$$X=\\frac{F_0}{\\sqrt{(k_e-m_e\\omega^2)^2+(c\\omega)^2}},\\qquad\\phi=\\operatorname{atan2}(c\\omega,k_e-m_e\\omega^2).$$\n\nThen $x_{\\mathrm{ss}}(t)=X\\sin(\\omega t-\\phi)$. This definition gives $X\\ge0$ and includes any sign change of the response in the phase.\n\nWith zero damping exactly at $\\omega=\\sqrt{k_e/m_e}$, no finite steady-state response exists. The resonant solution must include amplitude growth over time.",
              "rationale": {
                "whyThisMethod": "The equivalent mass and spring already include the pulley's effects, so the single-degree-of-freedom form applies.",
                "commonPitfall": "Using only the mass m ignores the pulley's angular acceleration."
              },
              "formulaSources": [
                {
                  "label": "Module 7: Harmonic forced vibration",
                  "note": "Steady-state response amplitude and phase from the equivalent mass, damping, and stiffness."
                }
              ],
              "id": "2025-uas-q2-s4"
            },
            {
              "title": "Calculate the force along the requested path",
              "content": "For the path through $k_1$ and $c$, the floor force is $F_T=k_1x+c\\dot x$. Substitute the steady-state response:\n\n$$F_T(t)=k_1X\\sin(\\omega t-\\phi)+c\\omega X\\cos(\\omega t-\\phi).$$\n\nIts amplitude is:\n\n$$F_{T,0}=X\\sqrt{k_1^2+(c\\omega)^2}.$$\n\nUse $k_1$ in this numerator, rather than $k_e$. The spring $k_2$ transfers load through its side anchor and the pulley, rather than through the floor path requested in the problem.",
              "rationale": {
                "whyThisMethod": "The response equation uses the whole system; the transmitted force follows a specific measurement point or load path.",
                "commonPitfall": "Replacing k1 with ke gives a general equivalent force, rather than the physical force through k1 and c."
              },
              "formulaSources": [
                {
                  "label": "Module 9: Vibration isolation",
                  "note": "Add the spring and damper forces on the floor as phasors."
                },
                {
                  "label": "2025 Final Exam",
                  "note": "Problem 2(d) limits the floor force to the first spring and damper. The second spring connects to the wall and affects the response, but does not belong to this floor-force path."
                }
              ],
              "id": "2025-uas-q2-s5"
            },
            {
              "title": "Check units and two limits",
              "content": "$J_O/(4r^2)$ has units of kg, while $k_2/4$ has units of N/m. If the pulley is massless and we remove the side spring, the result returns to $m\\ddot x+c\\dot x+k_1x=F$.\n\nIf $\\omega\\to0$, $X\\to F_0/(k_1+k_2/4)$. The force through $k_1$ is only part of the external force because the path through $k_2$ also carries load. This result matches the physical arrangement.",
              "rationale": {
                "whyThisMethod": "The zero-pulley-inertia limit tests the rotational contribution. The low-frequency limit tests load sharing through the two spring paths. Both checks help us assess the response and floor force separately."
              },
              "formulaSources": [
                {
                  "label": "Module 3: Energy method",
                  "note": "The unit check and zero-pulley-inertia limit follow from the equivalent mass."
                },
                {
                  "label": "Module 7: Harmonic forced vibration",
                  "note": "The damping and force limit checks use the same amplitude function as the steady-state response step."
                }
              ],
              "id": "2025-uas-q2-s6"
            }
          ],
          "finalAnswer": "$$\\boxed{\\begin{aligned}m_e&=m+\\frac{J_O}{4r^2},\\quad k_e=k_1+\\frac{k_2}{4},\\\\m_e\\ddot x+c\\dot x+k_ex&=F_0\\sin\\omega t,\\\\x_{\\mathrm{ss}}(t)&=\\frac{F_0\\sin(\\omega t-\\phi)}{\\sqrt{(k_e-m_e\\omega^2)^2+(c\\omega)^2}},\\\\F_{T,0}&=X\\sqrt{k_1^2+(c\\omega)^2}.\\end{aligned}}$$\n\n$\\phi=\\operatorname{atan2}(c\\omega,k_e-m_e\\omega^2)$.",
          "takeaway": "The radius ratio enters as a square in equivalent mass and stiffness. The transmitted force still follows the requested components."
        },
        "gmd-harmonic-practice": {
          "title": "Practice: interpret amplitude and phase",
          "tags": [
            "steady-state response",
            "phase",
            "resonance"
          ],
          "intro": "This original exercise checks the reasoning behind the use of harmonic response. Reference: [Module 7: Harmonic Force Excitation, pp. 3 to 16](https://drive.google.com/file/d/1pcxQsWzLbRk8D5G5KYeZ90D9Fj-K2Xwm/view).",
          "questions": [
            {
              "prompt": "At r = 1 with positive damping, how do the spring and inertia forces compare in the steady-state response?",
              "explanation": "At r = 1, the damping force balances the input force in the phasor balance.",
              "options": [
                {
                  "label": "Both are always zero.",
                  "feedback": "Both can be large, but they act in opposite directions.",
                  "id": "gmd-harmonic-pr-q1-o1"
                },
                {
                  "label": "They have equal magnitudes and balance each other.",
                  "feedback": "Correct. kX = mω²X when ω² = k/m.",
                  "id": "gmd-harmonic-pr-q1-o2"
                },
                {
                  "label": "They act in the same direction and add directly.",
                  "feedback": "Spring and inertia forces have opposite phases in harmonic motion.",
                  "id": "gmd-harmonic-pr-q1-o3"
                }
              ],
              "id": "gmd-harmonic-pr-q1"
            },
            {
              "prompt": "For a constant force and $r\\ll1$, a calculation gives $X\\approx F_0/(m\\omega^2)$. How would you assess it?",
              "explanation": "Check the frequency limits before accepting a numerical substitution.",
              "options": [
                {
                  "label": "It does not match the slow-motion limit; it should be $X\\approx F_0/k$.",
                  "feedback": "Correct. Stiffness dominates at low frequencies.",
                  "id": "gmd-harmonic-pr-q2-o1"
                },
                {
                  "label": "It is correct because inertia always dominates.",
                  "feedback": "Inertia decreases with ω² in slow motion.",
                  "id": "gmd-harmonic-pr-q2-o2"
                },
                {
                  "label": "It is correct if we take the phase as zero.",
                  "feedback": "Changing the phase does not correct an incorrect amplitude approximation.",
                  "id": "gmd-harmonic-pr-q2-o3"
                }
              ],
              "id": "gmd-harmonic-pr-q2"
            },
            {
              "prompt": "A problem asks for the response from t = 0 with a specified initial displacement. You have found only the steady-state response. What do you still need to do?",
              "explanation": "The steady-state response accounts for the force, but may not satisfy the initial position and velocity.",
              "options": [
                {
                  "label": "Double the steady-state amplitude.",
                  "feedback": "There is no general reason to double the amplitude.",
                  "id": "gmd-harmonic-pr-q3-o1"
                },
                {
                  "label": "Assume that initial conditions do not matter.",
                  "feedback": "The initial conditions determine the homogeneous part.",
                  "id": "gmd-harmonic-pr-q3-o2"
                },
                {
                  "label": "Add the homogeneous response to satisfy both initial conditions.",
                  "feedback": "Correct. The complete response is the sum of the homogeneous and particular parts.",
                  "id": "gmd-harmonic-pr-q3-o3"
                }
              ],
              "id": "gmd-harmonic-pr-q3"
            }
          ],
          "guidedTasks": [
            {
              "title": "Correct the phase above resonance",
              "prompt": "At a certain frequency, k − mω² is negative and cω is positive.",
              "workSample": "The calculator gives $\\arctan[c\\omega/(k-m\\omega^2)]=-15^\\circ$. Your friend writes $x=X\\sin(\\omega t+15^\\circ)$.",
              "question": {
                "prompt": "Which phase lag agrees with the model?",
                "explanation": "Use $\\phi=\\operatorname{atan2}(c\\omega,k-m\\omega^2)=165^\\circ$, then $x=X\\sin(\\omega t-\\phi)$.",
                "options": [
                  {
                    "label": "15°.",
                    "feedback": "The absolute value still selects the first quadrant.",
                    "id": "gmd-harmonic-guided-q-o1"
                  },
                  {
                    "label": "165°.",
                    "feedback": "Correct. A negative real part and positive imaginary part give the second quadrant.",
                    "id": "gmd-harmonic-guided-q-o2"
                  },
                  {
                    "label": "345°.",
                    "feedback": "This value still gives an effective phase of −15°, rather than a second-quadrant phase lag.",
                    "id": "gmd-harmonic-guided-q-o3"
                  }
                ]
              },
              "id": "gmd-harmonic-guided"
            }
          ],
          "essayTasks": [
            {
              "title": "Assess the claim “resonance is always infinite”",
              "prompt": "A system with $m=2\\,\\text{kg}$, $k=200\\,\\text{N/m}$, and $c=8\\,\\text{N s/m}$ receives a force $1\\sin(10t)\\,\\text{N}$. Your friend claims that its amplitude is infinite because the forcing frequency equals the natural frequency. Respond using the model, force balance, steady-state amplitude and phase, and the conditions under which unbounded amplitude does occur.",
              "sections": [
                "Known and find",
                "Assumptions and model",
                "Analysis",
                "Results and checks"
              ],
              "hints": [
                "Check whether damping is zero or positive.",
                "At $\\omega=\\omega_n$, the term $k-m\\omega^2$ is zero, but the term $c\\omega$ may not be zero.",
                "Use $X=F_0/(c\\omega_n)$, explain the phase, then compare with the undamped model."
              ],
              "rubric": [
                {
                  "label": "Model and frequency",
                  "fullCredit": "Identifies harmonic forcing and shows $\\omega_n=10\\,\\text{rad/s}$ and positive damping.",
                  "commonPartialError": "Ignores the given value of c.",
                  "id": "gmd-harmonic-essay-rubric-1"
                },
                {
                  "label": "Balance and amplitude",
                  "fullCredit": "Explains the cancellation of spring and inertia forces and obtains an amplitude of 12.5 mm.",
                  "commonPartialError": "Removes the cω term from the denominator.",
                  "id": "gmd-harmonic-essay-rubric-2"
                },
                {
                  "label": "Phase and meaning of the response",
                  "fullCredit": "Gives a phase lag of 90° and identifies the result as the steady-state response.",
                  "commonPartialError": "Presents the steady-state response as though it satisfies all initial conditions.",
                  "id": "gmd-harmonic-essay-rubric-3"
                },
                {
                  "label": "Ideal-resonance limit",
                  "fullCredit": "Explains that no finite steady-state response exists at exact undamped resonance; the response grows over time.",
                  "commonPartialError": "Claims that a real body's response actually reaches infinity.",
                  "id": "gmd-harmonic-essay-rubric-4"
                }
              ],
              "verifiedOutline": "$\\omega_n=\\sqrt{200/2}=10\\,\\text{rad/s}$ and $\\zeta=8/(2\\sqrt{400})=0{,}2$. At this frequency, $k-m\\omega^2=0$, but $c\\omega=80\\,\\text{N/m}$. Therefore, $X=1/80=0{,}0125\\,\\text{m}=12{,}5\\,\\text{mm}$ and $\\phi=90^\\circ$. The steady-state response is $x=0{,}0125\\sin(10t-\\pi/2)\\,\\text{m}$. In the ideal c = 0 model at exact resonance, the forced solution has an amplitude that grows over time. No finite steady-state amplitude exists. Linearity limits and structural strength restrict the model's use for real systems.",
              "id": "gmd-harmonic-essay"
            }
          ]
        }
      }
    },
    "gmd-unbalance": {
      "title": "Rotating unbalance",
      "items": {
        "gmd-unbalance-material": {
          "title": "When force increases with rotational speed",
          "tags": [
            "rotor",
            "rpm",
            "unbalance"
          ],
          "examHook": {
            "prompt": "A machine vibrates most at a certain speed, then its displacement decreases even as the unbalance force keeps rising. How can both happen?",
            "targetOutcome": "You can formulate the unbalance force, use the total mass correctly, and interpret the rotor response limits at high speeds."
          },
          "keyFormula": {
            "label": "Response to an unbalanced rotor",
            "note": "M is the total vibrating mass; mu is the unbalanced mass; e is the eccentricity. Do not add mu again if M already includes it."
          },
          "body": "An unbalanced mass rotates at a fixed distance from the axis. Its inertia-force components vary sinusoidally. **Eccentricity** $e$ is the distance of the unbalanced mass from the rotation axis, rather than the machine housing's motion amplitude.\n\n### Example from Module 8\n\nThe machine has total mass $M=100\\,\\text{kg}$, $k=10^6\\,\\text{N/m}$, $c=1000\\,\\text{N s/m}$, $m_u=0{,}1\\,\\text{kg}$, and $e=0{,}3\\,\\text{m}$.\n\nWe convert rpm to rad/s, calculate $F_0=m_ue\\omega^2$, then substitute that force into the harmonic response.\n\n| Rotational speed | Unbalance force $F_0$ | Machine housing amplitude $X$ |\n| --- | ---: | ---: |\n| 100 rpm | 3.290 N | 0.003326 mm |\n| 1000 rpm | 328.99 N | 2.309 mm |\n| 6000 rpm | 11843.53 N | 0.3078 mm |\n\nThe machine's natural frequency is $\\omega_n=\\sqrt{10^6/100}=100\\,\\text{rad/s}$, or about $954{,}9\\,\\text{rpm}$. A speed of 1000 rpm is close to this region, so the displacement is large.\n\n$$\\boxed{\\lim_{\\omega\\to\\infty}X=\\frac{m_ue}{M}=0{,}3000\\,\\text{mm}}$$\n\nA larger force does not automatically mean a larger displacement. Inertia also has a greater effect as frequency rises. This displacement limit does not guarantee safe stresses, accelerations, or support forces.\n\nReferences: [Module 8: Unbalanced Mass in a Rotor, pp. 2 to 6](https://drive.google.com/file/d/1znzYKBMfVkmftJfrWc7kNVYDeRFaXh1o/view); [Module 7: Harmonic Force Excitation, pp. 7 to 12](https://drive.google.com/file/d/1pcxQsWzLbRk8D5G5KYeZ90D9Fj-K2Xwm/view).",
          "microUnits": [
            {
              "title": "Convert the rotational speed before calculating force",
              "intuition": "One revolution contains 2π radians. We must convert rpm to rad/s because the centripetal-acceleration equation uses seconds as its time unit.",
              "formal": "$$\\omega=\\frac{2\\pi n}{60},\\qquad F_0=m_ue\\omega^2.$$ Speed $n$ is in rpm, $m_u$ in kg, $e$ in m, and $F_0$ in N. When comparing two speeds with the same unbalance, $F_{02}/F_{01}=(n_2/n_1)^2$.",
              "validityBounds": "The machine axis and rotational speed are assumed constant. A one-direction model uses the sinusoidal component of the rotating force, rather than treating the full force vector as constant.",
              "decisionCheck": {
                "prompt": "The speed rises from 600 to 1200 rpm. With unchanged unbalance, how does the force amplitude change?",
                "explanation": "$F_0\\propto n^2$, so $(1200/600)^2=4$.",
                "options": [
                  {
                    "label": "It doubles.",
                    "feedback": "Force depends on the square of rotational speed.",
                    "id": "gmd-unbalance-u1-q-o1"
                  },
                  {
                    "label": "It quadruples.",
                    "feedback": "Correct. A speed ratio of two gives a force ratio of four.",
                    "id": "gmd-unbalance-u1-q-o2"
                  },
                  {
                    "label": "It stays the same because the mass is unchanged.",
                    "feedback": "The mass stays the same, but the centripetal acceleration changes.",
                    "id": "gmd-unbalance-u1-q-o3"
                  }
                ]
              },
              "id": "gmd-unbalance-u1"
            },
            {
              "title": "Identify the mass that vibrates",
              "intuition": "The unbalanced mass moves with the machine housing and also rotates relative to it. Separating these motions explains why the total mass appears in the housing-acceleration term.",
              "formal": "If the housing displacement is $x$ and the total mass is $M$, the unbalanced mass has vertical coordinate $x+e\\sin\\omega t$. The balance gives $M\\ddot x+c\\dot x+kx=m_ue\\omega^2\\sin\\omega t$. Therefore, $\\omega_n=\\sqrt{k/M}$ and $\\zeta=c/(2\\sqrt{kM})$.",
              "validityBounds": "Check how the problem defines M: total mass or housing mass alone. Do not count mu twice.",
              "decisionCheck": {
                "prompt": "A problem gives a total machine mass of 100 kg, including an unbalanced rotor mass of 0.1 kg. Which mass belongs in ωn?",
                "explanation": "Derive the unbalanced mass's coordinate if the mass definition is unclear.",
                "options": [
                  {
                    "label": "99.9 kg.",
                    "feedback": "Subtracting the rotor removes mass that still moves with the machine housing.",
                    "id": "gmd-unbalance-u2-q-o1"
                  },
                  {
                    "label": "100.1 kg.",
                    "feedback": "The total mass already includes the rotor, so adding it counts it twice.",
                    "id": "gmd-unbalance-u2-q-o2"
                  },
                  {
                    "label": "100 kg.",
                    "feedback": "Correct. Use the problem's definition of total mass.",
                    "id": "gmd-unbalance-u2-q-o3"
                  }
                ]
              },
              "id": "gmd-unbalance-u2"
            },
            {
              "title": "Read the unbalance curve with r² in the numerator",
              "intuition": "The constant-force curve has a numerator of one. The unbalance curve has a numerator of r² because its driving force rises with speed. This difference changes the limits and peak location.",
              "formal": "The dimensionless amplitude is $MX/(m_ue)=r^2/\\sqrt{(1-r^2)^2+(2\\zeta r)^2}$. For $0<\\zeta<1/\\sqrt2$, the peak occurs at $r=1/\\sqrt{1-2\\zeta^2}$. As $r\\to\\infty$, $MX/(m_ue)\\to1$.",
              "validityBounds": "For small damping, the amplitude peak lies above r = 1. Equating the peak speed with ωn is an approximation that you must state.",
              "decisionCheck": {
                "prompt": "You estimate the natural frequency from the displacement peak in a damped-rotor test. What correction should you consider?",
                "explanation": "Use $\\omega_{\\rm puncak}=\\omega_n/\\sqrt{1-2\\zeta^2}$ if the model conditions hold.",
                "options": [
                  {
                    "label": "For small damping, the unbalance peak lies slightly above ωn.",
                    "feedback": "Correct. The ω² numerator shifts the peak compared with constant-force excitation.",
                    "id": "gmd-unbalance-u3-q-o1"
                  },
                  {
                    "label": "The peak is always exactly at ωn for all damping levels.",
                    "feedback": "That relation is only an approximation for very small damping.",
                    "id": "gmd-unbalance-u3-q-o2"
                  },
                  {
                    "label": "The peak is always below ωn, as with a constant force.",
                    "feedback": "This statement uses the curve for a different excitation type.",
                    "id": "gmd-unbalance-u3-q-o3"
                  }
                ]
              },
              "id": "gmd-unbalance-u3"
            }
          ],
          "checkpoints": [
            "I convert rpm to rad/s.",
            "I check the meaning of total mass in the problem.",
            "I explain why displacement does not tend to zero at high speeds."
          ],
          "simulation": {
            "title": "Rotating unbalance",
            "caption": "Sample values for exploration; the drawing follows the system layout. FBD arrows show reference directions, not force magnitudes.",
            "params": [
              {
                "label": "Frequency ratio r",
                "key": "ratio"
              },
              {
                "label": "Damping ratio ζ",
                "key": "zeta"
              }
            ]
          }
        },
        "gmd-2024-uas-2": {
          "title": "Counter-rotating rotors and floor force",
          "source": "2024/2025 Final Exam · Problem 2",
          "exam": {
            "term": "Final exam"
          },
          "statement": "A machine with total mass $M=100$ kg has two rotors, each with unbalanced mass $m=0.05$ kg at radius $r=0.3$ m. They rotate in opposite directions at $900$ rpm, with mirror-image phases as shown. Two springs, each with stiffness $k/2$, and one damper support the machine; $k=4\\times10^5$ N/m and $c=1000$ N s/m. Find the excitation force, machine amplitude, and dynamic floor force.",
          "given": [
            "$M=100\\,\\text{kg},\\ m=0.05\\,\\text{kg}$ per rotor, $r=0.3\\,\\text{m},\\ n=900\\,\\text{rpm}$.",
            "Total stiffness $k=4\\times10^5\\,\\text{N/m}$; $c=1000\\,\\text{N s/m}$."
          ],
          "asked": "(a) FBD. (b) Equation of motion. (c) Magnitude and direction of the total rotor force. (d) Machine amplitude. (e) Floor force.",
          "assumptions": [
            "The rotors are synchronized with mirror-image phases, so their horizontal forces cancel.",
            "M is the total moving mass; do not add 2m again.",
            "Vertical motion about static equilibrium; the calculated floor force is the dynamic component."
          ],
          "sourceNotes": [
            "The archive sits in the 2024 folder for academic year 2024/2025; the paper is dated 14 January 2025.",
            "Photos cover pages 1, 2, and 3 of a paper labeled as four pages. All three questions, totaling 100%, are readable; page 4 is unavailable.",
            "Each spring in the figure has stiffness k/2, so the total stiffness is k. The k in the data list is not the stiffness of each spring."
          ],
          "steps": [
            {
              "title": "Combine the two rotor forces",
              "content": "Convert the speed to rad/s:\n\n$$\\omega=\\frac{2\\pi n}{60}=30\\pi=94.24778\\,\\text{rad/s}.$$\n\nEach unbalanced mass produces a force amplitude $mr\\omega^2$. For the mirror-image pair, horizontal components oppose each other and vertical components point in the same direction.\n\n$$F_y(t)=2mr\\omega^2\\sin\\omega t,\\qquad F_x(t)=0.$$\n\nThe total vertical amplitude is:\n\n$$\\boxed{F_0=2(0.05)(0.3)(94.24778)^2=266.479\\,\\text{N}}.$$\n\nThe vertical force reverses direction every half-revolution; the resultant is not a constant upward force.",
              "hint": "The two rotors' directions and phases determine whether their forces add or cancel.",
              "rationale": {
                "whyThisMethod": "The two rotors' directions and phases determine whether their forces add or cancel."
              },
              "formulaSources": [
                {
                  "label": "Final exam for the 2024 academic year - photo of page 2",
                  "note": "Two rotors turn in opposite directions with the phases shown in problem 2."
                },
                {
                  "label": "Module 8: Rotating unbalance",
                  "note": "Derived from each eccentric mass's force components: the horizontal components cancel, and the vertical components add."
                }
              ],
              "id": "gmd24uasq2-s1"
            },
            {
              "title": "Draw the machine diagram and write its equation",
              "content": "In the dynamic FBD, the two springs give a total force $-kx$, the damper gives $-c\\dot x$, the rotors give $F_y(t)$, and inertia gives $-M\\ddot x$.\n\n$$F_0\\sin\\omega t-kx-c\\dot x-M\\ddot x=0.$$\n\nTherefore,\n\n$$\\boxed{100\\ddot x+1000\\dot x+400000x=266.479\\sin(94.24778t)}.$$\n\nWeight and the initial spring forces already balance. The rotor force enters as harmonic excitation of the machine's vertical coordinate.",
              "hint": "Add the two parallel springs, but use the total mass only once.",
              "rationale": {
                "whyThisMethod": "Add the two parallel springs, but use the total mass only once."
              },
              "formulaSources": [
                {
                  "label": "Module 8: Rotating unbalance",
                  "note": "The total mass in the equation of motion already includes the rotor mass that translates with the machine."
                },
                {
                  "label": "Module 4: Equivalent systems",
                  "note": "Add the parallel support stiffnesses because their displacements are equal."
                },
                {
                  "label": "Final exam for the 2024 academic year - photo of page 2",
                  "note": "The number of supports and the definition of total mass come from problem 2."
                }
              ],
              "id": "gmd24uasq2-s2"
            },
            {
              "title": "Calculate the machine amplitude and phase",
              "content": "The steady-state response amplitude is\n\n$$X=\\frac{F_0}{\\sqrt{(k-M\\omega^2)^2+(c\\omega)^2}}.$$\n\nSubstitute $k-M\\omega^2\\approx-488264.396\\,\\text{N/m}$ and $c\\omega\\approx94247.780\\,\\text{N/m}$:\n\n$$\\boxed{X=0.000535877\\,\\text{m}=0.535877\\,\\text{mm}}.$$\n\nThe displacement phase lag is\n\n$$\\phi=\\operatorname{atan2}(c\\omega,k-M\\omega^2)\\approx169.08^\\circ.$$\n\nThe operating frequency exceeds the natural frequency $\\sqrt{k/M}=63.2456\\,\\text{rad/s}$, so the phase is already close to the opposite-phase condition.",
              "hint": "Use the dynamic stiffness k−Mω² and the damping contribution in squared form.",
              "rationale": {
                "whyThisMethod": "Use the dynamic stiffness k−Mω² and the damping contribution in squared form."
              },
              "formulaSources": [
                {
                  "label": "Module 7: Harmonic forced vibration",
                  "note": "Steady-state response amplitude and phase with the correct phase quadrant."
                },
                {
                  "label": "Final exam for the 2024 academic year - photo of page 2",
                  "note": "Rotor speed, eccentricity, mass, and support parameters from problem 2."
                }
              ],
              "id": "gmd24uasq2-s3"
            },
            {
              "title": "Calculate the dynamic floor force",
              "content": "The force transmitted through the springs and damper is $F_T(t)=kx+c\\dot x$. Its two components have a phase difference of $90^\\circ$:\n\n$$F_{T,0}=X\\sqrt{k^2+(c\\omega)^2}.$$\n\n$$\\boxed{F_{T,0}=220.220\\,\\text{N}}.$$\n\nThe transmissibility ratio is $F_{T,0}/F_0\\approx0.8264$. This value is below one, but not zero. If the problem asks for the total instantaneous floor force, add the static load $Mg$ using the same direction convention.",
              "hint": "The floor force does not directly equal the rotor force; the mass response changes its magnitude.",
              "rationale": {
                "whyThisMethod": "The floor force does not directly equal the rotor force; the mass response changes its magnitude.",
                "commonPitfall": "Do not add kX and cωX directly."
              },
              "formulaSources": [
                {
                  "label": "Module 9: Vibration isolation",
                  "note": "Calculate the total force amplitude at the base from the spring-force and damper-force phasors."
                }
              ],
              "id": "gmd24uasq2-s4"
            }
          ],
          "finalAnswer": "$$\\boxed{F_0=266.479\\,\\text{N}\\ \\text{(vertical)},\\quad X=0.535877\\,\\text{mm},\\quad F_{T,0}=220.220\\,\\text{N}}$$",
          "takeaway": "Check the rotor phases, each spring's stiffness, and the meaning of total mass before substituting numbers.",
          "simulation": {
            "title": "Counter-rotating unbalances",
            "caption": "FBD arrows show reference directions. The graph and motion use the same time; motion is magnified only for display.",
            "params": [
              {
                "label": "Frequency ratio r",
                "key": "ratio"
              }
            ]
          }
        },
        "2025-uts2-q1": {
          "title": "Unbalanced rotor on an end-pivoted rod",
          "source": "Midterm 2 2025 · Problem 1 · 40%",
          "exam": {
            "term": "Midterm 2"
          },
          "statement": "A machine of total mass $M=500\\,\\mathrm{kg}$ sits at the end of a uniform rigid bar of length $L$ and mass $m_1$. The bar pivots at its left end. A spring $k$ supports the point $L/2$, and a damper $c$ supports the point $L/4$. A rotor inside the machine has unbalanced mass $m$, eccentricity $r_1$, and constant rotational speed $\\omega$.\n\n**(a)** Draw the FBD. **(b)** Derive the small-angle equation of motion. **(c)** Find the steady-state response $\\theta(t)$. **(d)** Find the amplitude of the total vertical floor force **through the spring and damper**.",
          "given": [
            "$M=500\\,\\mathrm{kg}$ includes the rotor mass; the machine housing mass in the figure is $(M-m)$.",
            "$J_G=m_1L^2/12$; the spring is at $L/2$, and the damper is at $L/4$.",
            "Rotor-force component: $F(t)=mr_1\\omega^2\\sin\\omega t$."
          ],
          "asked": "The rotational equation, amplitude and phase of $\\theta(t)$, and floor-force amplitude through $k$ and $c$.",
          "assumptions": [
            "Small angles about horizontal equilibrium; a rigid bar and a frictionless pin.",
            "We treat the machine mass as concentrated at the bar end. M includes the rotor, so we do not add the rotor mass again.",
            "Rotor speed is constant; the model uses the vertical excitation component at the equilibrium geometry.",
            "We calculate the steady-state response after the transient component decays. Part (d) excludes the dynamic hinge reaction."
          ],
          "sourceNotes": [
            "The problem gives M=500 kg, but no numerical values for m1, L, k, c, m, r1, or ω. The complete answer is therefore symbolic. Simulation example values are only for exploration."
          ],
          "simulation": {
            "title": "Machine on a hinged beam",
            "caption": "Sample values for exploration; the drawing follows the system layout. FBD arrows show reference directions, not force magnitudes.",
            "params": [
              {
                "label": "Frequency ratio r",
                "key": "ratio"
              }
            ]
          },
          "steps": [
            {
              "title": "Relate the angle to each point's motion",
              "content": "Take angle $\\theta$ as positive when the right end rises. For small angles, a point at distance $s$ from the hinge moves by $s\\theta$.\n\n$$y_M=L\\theta,\\qquad y_k=\\frac L2\\theta,\\qquad y_c=\\frac L4\\theta.$$\n\nThe dynamic spring force is $-k(L/2)\\theta$, while the damper force is $-c(L/4)\\dot\\theta$. The vertical rotor force acts at the end, so its moment is $mr_1\\omega^2L\\sin\\omega t$.",
              "rationale": {
                "whyThisMethod": "The spring, damper, and machine sit at three different distances from the hinge. Each point's motion relation determines the deformation, velocity, and moment in the angular equation.",
                "commonPitfall": "Using the machine-end displacement for the damper would incorrectly increase the damping contribution."
              },
              "hint": "Mark the three different arms before adding moments.",
              "formulaSources": [
                {
                  "label": "Midterm 2 Problems, 2025",
                  "note": "Machine, spring, and damper locations and arm lengths in problem 1."
                },
                {
                  "label": "Module 3: Energy method",
                  "note": "The small-displacement relation for points along the bar."
                },
                {
                  "label": "Module 8: Rotating unbalance",
                  "note": "The harmonic force comes from a rotating eccentric mass."
                }
              ],
              "id": "2025-uts2-q1-s1"
            },
            {
              "title": "Draw the FBD and find the rotational inertia",
              "content": "The bar-and-machine FBD includes the rotor force, spring force, damper force, weights, and pin reactions. In the D'Alembert FBD, add the machine inertia force $-ML\\ddot\\theta$ at the end. The bar contributes an equivalent couple about the pin $-(m_1L^2/3)\\ddot\\theta$.\n\nThe bar inertia about the pin and the total inertia are:\n\n$$J_{O,\\mathrm{rod}}=\\frac{m_1L^2}{12}+m_1\\left(\\frac L2\\right)^2=\\frac{m_1L^2}{3},\\qquad I=\\left(M+\\frac{m_1}{3}\\right)L^2.$$\n\nWe use $M$, rather than $M+m$. The value $M$ already includes the rotor mass that moves with the machine.",
              "rationale": {
                "whyThisMethod": "Taking moments about the pin removes pin reactions from the angular equation.",
                "commonPitfall": "Adding M+m counts the rotor mass twice."
              },
              "formulaSources": [
                {
                  "label": "Module 2: Free vibration",
                  "note": "The bar's inertia about the pivot uses the parallel-axis theorem."
                },
                {
                  "label": "Module 8: Rotating unbalance",
                  "note": "A machine mass stated as the total mass already includes the rotor component that moves with it."
                },
                {
                  "label": "Midterm 2 Problems, 2025",
                  "note": "The definition of total mass as 500 kg and the machine-bar geometry in problem 1."
                }
              ],
              "id": "2025-uts2-q1-s2"
            },
            {
              "title": "Write the signed moment balance with zero on one side",
              "content": "Subtract the static state, then add the dynamic moments:\n\n$$mr_1\\omega^2L\\sin\\omega t-\\frac{kL^2}{4}\\theta-\\frac{cL^2}{16}\\dot\\theta-I\\ddot\\theta=0.$$\n\nWith $C=cL^2/16$, $K=kL^2/4$, and $Q_0=mr_1\\omega^2L$, the standard form is:\n\n$$I\\ddot\\theta+C\\dot\\theta+K\\theta=Q_0\\sin\\omega t.$$\n\nNotice $L^2/16$ in the damping term. The damper sits at one-quarter of the length, so its rotational damping effect follows the square of $1/4$.",
              "rationale": {
                "whyThisMethod": "The moment balance combines the rotor force and all restraining elements in one angular coordinate. Its standard form lets us identify inertia, damping, stiffness, and input-moment amplitude separately."
              },
              "checkpoint": {
                "prompt": "If we move the damper from L/4 to L/2 with c unchanged, how does C change?",
                "options": [
                  {
                    "label": "C becomes four times its original value.",
                    "feedback": "The arm doubles, so its square becomes four times as large.",
                    "id": "2025-uts2-q1-c-a"
                  },
                  {
                    "label": "C doubles.",
                    "feedback": "Both the force and moment arm change.",
                    "id": "2025-uts2-q1-c-1"
                  },
                  {
                    "label": "C stays the same.",
                    "feedback": "The mounting location determines the equivalent angular damping.",
                    "id": "2025-uts2-q1-c-2"
                  }
                ]
              },
              "formulaSources": [
                {
                  "label": "Module 1: Introduction",
                  "note": "Moment balance about the bar pivot."
                },
                {
                  "label": "Module 5: Viscous damping",
                  "note": "Derived by converting spring and damper forces into moments; the arms appear as squares."
                },
                {
                  "label": "Midterm 2 Problems, 2025",
                  "note": "The excitation-force arm and attachments follow problem 1."
                }
              ],
              "id": "2025-uts2-q1-s3"
            },
            {
              "title": "Calculate the steady-state amplitude and phase",
              "content": "Try a steady-state solution $\\theta(t)=\\Theta\\sin(\\omega t-\\phi)$. The dynamic stiffness magnitude comes from the difference between stiffness and inertia, together with damping:\n\n$$\\Theta=\\frac{Q_0}{\\sqrt{(K-I\\omega^2)^2+(C\\omega)^2}},\\qquad \\phi=\\operatorname{atan2}(C\\omega,K-I\\omega^2).$$\n\nTherefore, $\\theta(t)=\\Theta\\sin(\\omega t-\\phi)$. The function $\\operatorname{atan2}$ keeps the phase in the correct quadrant as $\\omega$ passes through the natural frequency. If $c=0$ at exact resonance, the steady-state amplitude formula has no finite value.",
              "rationale": {
                "whyThisMethod": "After the transient decays, the sinusoidal solution has the same frequency as the force.",
                "whyNotAlternative": "The free-vibration formula does not include the rotor force that keeps acting.",
                "commonPitfall": "Single-argument arctan can give a negative phase when the denominator changes sign."
              },
              "formulaSources": [
                {
                  "label": "Module 7: Harmonic forced vibration",
                  "note": "Steady-state response amplitude and phase applied to the rotational coordinate."
                }
              ],
              "id": "2025-uts2-q1-s4"
            },
            {
              "title": "Add the floor forces using their phases",
              "content": "The floor force through both elements is:\n\n$$F_{T,k}=\\frac{kL}{2}\\Theta\\sin(\\omega t-\\phi),\\qquad F_{T,c}=\\frac{cL\\omega}{4}\\Theta\\cos(\\omega t-\\phi).$$\n\nThe forces have a phase difference of $90^\\circ$ because damper force follows velocity. Therefore, the total amplitude is not the direct sum of the individual amplitudes:\n\n$$F_{T,0}=\\Theta\\sqrt{\\left(\\frac{kL}{2}\\right)^2+\\left(\\frac{cL\\omega}{4}\\right)^2}.$$\n\nThe values $K\\Theta$ and $C\\omega\\Theta$ are **moments**, rather than forces. We use one arm factor in each force expression in this step.",
              "rationale": {
                "whyThisMethod": "Adding sine and cosine terms gives the square root of the sum of squares for the resultant amplitude.",
                "commonPitfall": "Using √(K²+(Cω)²)Θ gives units of N m, while the problem asks for N."
              },
              "formulaSources": [
                {
                  "label": "Module 9: Vibration isolation",
                  "note": "Add the spring and damper forces as phasors because they differ in phase by a quarter-period."
                },
                {
                  "label": "Midterm 2 Problems, 2025",
                  "note": "Problem 1(d) asks for the combined spring and damper force. Each uses its own motion arm; this differs from adding all support reactions."
                }
              ],
              "id": "2025-uts2-q1-s5"
            },
            {
              "title": "Check the requested quantity",
              "content": "The units of $Q_0$ and $K\\Theta$ are $\\mathrm{N\\,m}$; the units of $F_{T,0}$ are $\\mathrm N$. If $c=0$, the floor force through both elements becomes $kL\\Theta/2$.\n\nThe hinge can also transmit dynamic force. However, part (d) specifically asks for the spring-and-damper path. We do not add the hinge reaction to that answer. Because the component data are incomplete, we cannot determine a numerical force from $M=500\\,\\mathrm{kg}$ alone.",
              "rationale": {
                "whyThisMethod": "The path named in the problem determines which forces we need to calculate. A unit check distinguishes floor force from equivalent moment, then the no-damper limit checks the result.",
                "whyNotAlternative": "Adding the hinge reaction would give the total force at all supports, rather than the requested force through the spring and damper."
              },
              "formulaSources": [
                {
                  "label": "Module 9: Vibration isolation",
                  "note": "The no-damper limit check follows from the phasor sum of the transmitted forces."
                },
                {
                  "label": "Midterm 2 Problems, 2025",
                  "note": "The unit and force-path checks follow the quantity requested in problem 1(d)."
                }
              ],
              "id": "2025-uts2-q1-s6"
            }
          ],
          "finalAnswer": "$$\\boxed{\\begin{aligned}I&=(500+m_1/3)L^2,\\quad C=cL^2/16,\\quad K=kL^2/4,\\\\I\\ddot\\theta+C\\dot\\theta+K\\theta&=mr_1\\omega^2L\\sin\\omega t,\\\\\\theta_{\\mathrm{ss}}(t)&=\\frac{mr_1\\omega^2L\\sin(\\omega t-\\phi)}{\\sqrt{(K-I\\omega^2)^2+(C\\omega)^2}},\\\\F_{T,0}&=\\Theta\\sqrt{(kL/2)^2+(cL\\omega/4)^2}.\\end{aligned}}$$\n\n$\\phi=\\operatorname{atan2}(C\\omega,K-I\\omega^2)$. The final force passes only through the spring and damper.",
          "takeaway": "Squared arms appear in the moment equation. When finding support forces, return to each element's force and phase."
        },
        "gmd-unbalance-practice": {
          "title": "Practice: explain the effect of rotational speed",
          "tags": [
            "unbalance",
            "frequency limits"
          ],
          "intro": "This original exercise distinguishes constant force from unbalance force. Reference: [Module 8: Unbalanced Mass in a Rotor, pp. 2 to 6](https://drive.google.com/file/d/1znzYKBMfVkmftJfrWc7kNVYDeRFaXh1o/view).",
          "questions": [
            {
              "prompt": "Balancing halves the product of unbalanced mass and eccentricity. Other parameters and the speed stay the same. How does the steady-state response amplitude change?",
              "explanation": "Separate the parameters that determine the force from those that determine the system response.",
              "options": [
                {
                  "label": "It becomes one-quarter as large because the force contains ω².",
                  "feedback": "The speed does not change. Only the product mu e changes.",
                  "id": "gmd-unbalance-pr-q1-o1"
                },
                {
                  "label": "It stays the same because the total mass is almost unchanged.",
                  "feedback": "The input force decreases even though the total mass is almost unchanged.",
                  "id": "gmd-unbalance-pr-q1-o2"
                },
                {
                  "label": "It halves in the linear model.",
                  "feedback": "Correct. Force and response are proportional to the product mu e.",
                  "id": "gmd-unbalance-pr-q1-o3"
                }
              ],
              "id": "gmd-unbalance-pr-q1"
            },
            {
              "prompt": "You add machine mass to reduce displacement. What should you check before claiming that the change always helps?",
              "explanation": "Compare the full response function at the operating speed, rather than just one parameter.",
              "options": [
                {
                  "label": "The shift in natural frequency and its closeness to the operating speed.",
                  "feedback": "Correct. Adding mass lowers ωn and can move the system closer to resonance.",
                  "id": "gmd-unbalance-pr-q2-o1"
                },
                {
                  "label": "Only the unbalance force, because k does not change.",
                  "feedback": "The response denominator also changes through the total mass.",
                  "id": "gmd-unbalance-pr-q2-o2"
                },
                {
                  "label": "There is no need; more mass always gives less displacement.",
                  "feedback": "This conclusion does not hold in general near resonance.",
                  "id": "gmd-unbalance-pr-q2-o3"
                }
              ],
              "id": "gmd-unbalance-pr-q2"
            },
            {
              "prompt": "At very high speeds, the housing amplitude approaches $m_ue/M$. Does its acceleration amplitude also stay constant?",
              "explanation": "The acceleration amplitude is $\\omega^2X$. If X approaches a constant, acceleration rises with the square of frequency.",
              "options": [
                {
                  "label": "Yes, because displacement stays the same.",
                  "feedback": "Harmonic acceleration has a factor of ω².",
                  "id": "gmd-unbalance-pr-q3-o1"
                },
                {
                  "label": "No; the acceleration amplitude keeps rising approximately in proportion to ω².",
                  "feedback": "Correct. A displacement limit is not the same as an acceleration limit.",
                  "id": "gmd-unbalance-pr-q3-o2"
                },
                {
                  "label": "It becomes zero.",
                  "feedback": "A higher frequency produces greater acceleration for the same displacement.",
                  "id": "gmd-unbalance-pr-q3-o3"
                }
              ],
              "id": "gmd-unbalance-pr-q3"
            }
          ],
          "guidedTasks": [
            {
              "title": "Include the force's dependence on rotational speed",
              "prompt": "You already have the response formula for a sinusoidal force of amplitude F0.",
              "workSample": "$X=F_0/\\sqrt{(k-M\\omega^2)^2+(c\\omega)^2}$. For an unbalanced rotor, replace $F_0$ with ...",
              "question": {
                "prompt": "Which substitution is correct?",
                "explanation": "Check the units: kg × m × s⁻² = N.",
                "options": [
                  {
                    "label": "$m_ue\\omega$",
                    "feedback": "The result has units of kg m/s, rather than force.",
                    "id": "gmd-unbalance-guided-q-o1"
                  },
                  {
                    "label": "$Mge$",
                    "feedback": "This expression is not a harmonic force due to rotation, and its units are also wrong.",
                    "id": "gmd-unbalance-guided-q-o2"
                  },
                  {
                    "label": "$m_ue\\omega^2$",
                    "feedback": "Correct. This expression gives the amplitude of a force component due to a rotating mass.",
                    "id": "gmd-unbalance-guided-q-o3"
                  }
                ]
              },
              "id": "gmd-unbalance-guided"
            }
          ],
          "essayTasks": [
            {
              "title": "Compare two speeds without drawing the wrong conclusion",
              "prompt": "Use the machine from Module 8: $M=100\\,\\text{kg}$, $k=10^6\\,\\text{N/m}$, $c=1000\\,\\text{N s/m}$, $m_u=0{,}1\\,\\text{kg}$, and $e=0{,}3\\,\\text{m}$. Compare the responses at 1000 and 6000 rpm. Explain why the force rises while displacement falls, and why reduced displacement alone does not establish safe operating conditions.",
              "sections": [
                "Known and find",
                "Assumptions and model",
                "Analysis",
                "Results and checks"
              ],
              "hints": [
                "First find the natural frequency and locate both speeds relative to it.",
                "Convert rpm to rad/s; calculate $F_0=m_ue\\omega^2$ and the response denominator for each speed.",
                "Compare the amplitudes with the limit $m_ue/M$, then discuss acceleration, support forces, and structural limits."
              ],
              "rubric": [
                {
                  "label": "Model and conversion",
                  "fullCredit": "Uses a total mass of 100 kg and converts rpm correctly.",
                  "commonPartialError": "Counts the unbalanced mass twice or substitutes rpm directly.",
                  "id": "gmd-unbalance-essay-rubric-1"
                },
                {
                  "label": "Calculations for both conditions",
                  "fullCredit": "Calculates force and displacement at both speeds with correct units.",
                  "commonPartialError": "Treats F0 as constant when speed changes.",
                  "id": "gmd-unbalance-essay-rubric-2"
                },
                {
                  "label": "Physical reasoning",
                  "fullCredit": "Explains the closeness of 1000 rpm to the natural frequency and the high-frequency displacement limit.",
                  "commonPartialError": "Claims that a larger force always means a larger displacement.",
                  "id": "gmd-unbalance-essay-rubric-3"
                },
                {
                  "label": "Limits of the conclusion",
                  "fullCredit": "Distinguishes displacement from acceleration, support force, stress, and operating limits.",
                  "commonPartialError": "Calls a high speed safe only because displacement is smaller.",
                  "id": "gmd-unbalance-essay-rubric-4"
                }
              ],
              "verifiedOutline": "$\\omega_n=100\\,\\text{rad/s}$, or about $954{,}9\\,\\text{rpm}$. At 1000 rpm, $\\omega=104{,}72\\,\\text{rad/s}$, $F_0=328{,}99\\,\\text{N}$, and $X=2{,}309\\,\\text{mm}$. At 6000 rpm, $\\omega=628{,}32\\,\\text{rad/s}$, $F_0=11843{,}53\\,\\text{N}$, and $X=0{,}3078\\,\\text{mm}$. The first speed is near resonance; the second approaches the limit $m_ue/M=0{,}3000\\,\\text{mm}$. Acceleration $\\omega^2X$ and support forces need separate checks. This model does not specify safe structural or rotor limits.",
              "id": "gmd-unbalance-essay"
            }
          ]
        }
      }
    },
    "gmd-isolation": {
      "title": "Vibration isolation",
      "items": {
        "gmd-isolation-material": {
          "title": "Separate base motion from mass motion",
          "tags": [
            "isolation",
            "transmissibility",
            "suspension"
          ],
          "examHook": {
            "prompt": "A vehicle travels over a wavy road. Does the spring stretch by the body motion, the road motion, or their difference?",
            "targetOutcome": "You can choose absolute or relative coordinates and identify the isolation region and the effects of damping."
          },
          "keyFormula": {
            "label": "Absolute amplitude ratio and force transmissibility",
            "note": "Two ratios have the same form in two different problems: base motion and a machine force on a fixed base."
          },
          "body": "We need two positions: the mass motion $x(t)$ and the base motion $y(t)$. The spring and damper respond to the difference between the motions of their ends. **Transmissibility** states how much of a disturbance passes through, with a clearly defined input and output.\n\n### Example: reducing a base disturbance\n\nThis learning example uses $m=100\\,\\text{kg}$, $k=10000\\,\\text{N/m}$, and $c=200\\,\\text{N s/m}$. The base moves with amplitude $Y=5\\,\\text{mm}$ at $\\omega=20\\,\\text{rad/s}$.\n\n1. $\\omega_n=10\\,\\text{rad/s}$ and $\\zeta=0{,}10$, so $r=2$.\n2. Use the **absolute** motion ratio, $X/Y=\\sqrt{1+0{,}4^2}/\\sqrt{(1-4)^2+0{,}4^2}=0{,}3559$.\n3. The body amplitude becomes $X=0{,}3559(5)=1{,}779\\,\\text{mm}$.\n\n$$\\boxed{X=1{,}779\\,\\text{mm}<Y;\\quad r=2>\\sqrt2}$$\n\nX alone does not tell us the suspension travel. Travel depends on the amplitude of $z=x-y$, including the phase difference between the two motions. Do not calculate relative amplitude by subtracting X − Y.\n\nReference: [Module 9: Vibration Isolation, pp. 2 to 10](https://drive.google.com/file/d/18zS_l8SLGjvrNF4Zfa4ymut3uTiJ9i3l/view).",
          "microUnits": [
            {
              "title": "Write the correct spring extension",
              "intuition": "If the mass and base rise together by the same distance, the spring does not stretch further. This example shows directly why the spring force must use x − y.",
              "formal": "The motion balance is $$m\\ddot x+c(\\dot x-\\dot y)+k(x-y)=0.$$ For $z=x-y$, we obtain $m\\ddot z+c\\dot z+kz=-m\\ddot y$. $x$, $y$, and $z$ all have units of m, but describe different motions.",
              "validityBounds": "The mass acceleration in the force balance remains absolute acceleration. Changing coordinates to z must bring the term −mÿ onto the right side.",
              "decisionCheck": {
                "prompt": "The mass and base move exactly together, x(t) = y(t). What is the dynamic spring extension?",
                "explanation": "Check both ends' motion before writing the spring or damper force.",
                "options": [
                  {
                    "label": "Equal to x.",
                    "feedback": "The spring connects two ends that move together. Its length does not change.",
                    "id": "gmd-isolation-u1-q-o1"
                  },
                  {
                    "label": "Zero.",
                    "feedback": "Correct. The extension is x − y = 0.",
                    "id": "gmd-isolation-u1-q-o2"
                  },
                  {
                    "label": "Twice x.",
                    "feedback": "Adding the positions of the two ends does not give the change in length.",
                    "id": "gmd-isolation-u1-q-o3"
                  }
                ]
              },
              "id": "gmd-isolation-u1"
            },
            {
              "title": "Find where isolation begins",
              "intuition": "A ratio below one means the output is smaller than the input we compare it with. We can find this boundary directly from the formula without guessing from a graph.",
              "formal": "With $T_R^2=[1+(2\\zeta r)^2]/[(1-r^2)^2+(2\\zeta r)^2]$, the condition $T_R<1$ gives $(1-r^2)^2>1$. For $r>0$, the result is $$r>\\sqrt2.$$ At $r=\\sqrt2$, $T_R=1$ for every fixed $\\zeta$.",
              "validityBounds": "r > 1 alone is not enough for isolation. This model is linear, harmonic, and uses the steady response.",
              "decisionCheck": {
                "prompt": "The system operates at r = 1.2. Does it already isolate absolute motion?",
                "explanation": "Passing the natural frequency and entering the isolation region are two different boundaries.",
                "options": [
                  {
                    "label": "Yes, because it has passed resonance.",
                    "feedback": "The region $1<r<\\sqrt2$ still gives a ratio greater than one.",
                    "id": "gmd-isolation-u2-q-o1"
                  },
                  {
                    "label": "Yes, as long as the mass is large enough.",
                    "feedback": "Mass already enters r; the decision needs the complete ratio.",
                    "id": "gmd-isolation-u2-q-o2"
                  },
                  {
                    "label": "Not yet, because $r$ is still below $\\sqrt2$.",
                    "feedback": "Correct. The amplitude ratio is still above one.",
                    "id": "gmd-isolation-u2-q-o3"
                  }
                ]
              },
              "id": "gmd-isolation-u2"
            },
            {
              "title": "Explain the benefits and limits of damping",
              "intuition": "Damping helps as a machine passes through resonance. Far into the isolation region, the damper also transmits a force proportional to relative velocity to the base. Choose damping to suit the operating range.",
              "formal": "For $r\\gg1$ and $\\zeta>0$, $T_R\\approx2\\zeta/r$. If $c=0$, $T_R\\approx1/r^2$. Under force excitation, the force amplitude transmitted to the base is $F_T=\\sqrt{(kX)^2+(c\\omega X)^2}$.",
              "validityBounds": "Do not add the spring and damper force amplitudes as kX + cωX. In sinusoidal motion, these forces differ in phase by 90°.",
              "decisionCheck": {
                "prompt": "You add damping to reduce the peak during startup. What effect should you check at a high operating speed?",
                "explanation": "A design must account for startup and steady operation, not just one frequency.",
                "options": [
                  {
                    "label": "The transmitted force may increase.",
                    "feedback": "Correct. A damper can increase transmissibility in the isolation region.",
                    "id": "gmd-isolation-u3-q-o1"
                  },
                  {
                    "label": "All amplitudes must decrease at every frequency.",
                    "feedback": "Damping does not improve every response measure in all conditions.",
                    "id": "gmd-isolation-u3-q-o2"
                  },
                  {
                    "label": "The boundary $\\sqrt2$ changes to zero.",
                    "feedback": "The boundary $T_R=1$ remains $r=\\sqrt2$ in this model.",
                    "id": "gmd-isolation-u3-q-o3"
                  }
                ]
              },
              "id": "gmd-isolation-u3"
            },
            {
              "title": "Convert the road profile to a frequency in time",
              "intuition": "The road wavelength gives the distance between peaks. Vehicle speed sets how many peaks the vehicle passes each second.",
              "formal": "For a sinusoidal road with wavelength $\\lambda$ and speed $v$, $$f=\\frac v\\lambda,\\quad \\omega=\\frac{2\\pi v}{\\lambda}.$$ If the suspension's static deflection is $\\Delta=mg/k$, then $\\omega_n=\\sqrt{g/\\Delta}$. The speed at $r=1$ is $v=\\lambda\\omega_n/(2\\pi)$.",
              "validityBounds": "Enter v in m/s, not km/h. Real roads may contain many frequencies; a single sine wave is only an initial model.",
              "decisionCheck": {
                "prompt": "Vehicle speed stays fixed, but the road wavelength halves. What happens to the excitation frequency?",
                "explanation": "Distinguish a wave in space from periodic motion in time.",
                "options": [
                  {
                    "label": "It halves.",
                    "feedback": "The vehicle actually passes road peaks twice as often.",
                    "id": "gmd-isolation-u4-q-o1"
                  },
                  {
                    "label": "It doubles.",
                    "feedback": "Correct. f = v/λ doubles when λ halves.",
                    "id": "gmd-isolation-u4-q-o2"
                  },
                  {
                    "label": "It stays fixed because speed stays fixed.",
                    "feedback": "Frequency depends on both speed and the distance between peaks.",
                    "id": "gmd-isolation-u4-q-o3"
                  }
                ]
              },
              "id": "gmd-isolation-u4"
            }
          ],
          "checkpoints": [
            "I distinguish mass motion, base motion, and relative motion.",
            "I check whether the frequency ratio exceeds the square root of two before claiming isolation.",
            "I explain the effects of damping at resonance and at high speed."
          ],
          "simulation": {
            "title": "Base excitation and isolation",
            "caption": "Sample values for exploration; the drawing follows the system layout. FBD arrows show reference directions, not force magnitudes.",
            "params": [
              {
                "label": "Frequency ratio r",
                "key": "ratio"
              },
              {
                "label": "Damping ratio ζ",
                "key": "zeta"
              }
            ]
          }
        },
        "gmd-2023-uts2-3": {
          "title": "Isolation, sensors, and coordinate selection",
          "source": "Midterm 2 2023 · Problem 3",
          "exam": {
            "term": "Midterm 2"
          },
          "statement": "Answer three concept questions.\n\n- **(a)** Explain what machine transmissibility means and how to derive it.\n- **(b)** Compare the operating ranges of accelerometers and seismometers.\n- **(c)** Explain what changes when a two-degree-of-freedom system uses new coordinates.\n\nThe frequencies in the source are $1$ and $5\\,\\text{Hz}$, with mode ratios $0.5$ and $-1$.",
          "given": [
            "$f_{n1}=1\\,\\text{Hz},\\ (X_1/X_2)_1=0.5$.",
            "$f_{n2}=5\\,\\text{Hz},\\ (X_1/X_2)_2=-1$."
          ],
          "asked": "Connect isolator design, sensor ranges, and the physical meaning of modes to their models.",
          "assumptions": [
            "The isolator and sensor models each have one degree of freedom, are linear, and use viscous damping.",
            "The coordinate transformation in part (c) is constant, linear, and invertible. It removes no degrees of freedom."
          ],
          "steps": [
            {
              "title": "Define the transmitted quantity",
              "content": "**Transmissibility** compares the transmitted amplitude with the input amplitude. For a machine force, $T_F=F_T/F_0$; for base motion, $T_X=X/Y$.\n\nFor the same mass, spring, and damper model:\n\n$$T_F=T_X=\\frac{\\sqrt{1+(2\\zeta r)^2}}{\\sqrt{(1-r^2)^2+(2\\zeta r)^2}},\\qquad r=\\frac\\omega{\\omega_n}.$$\n\nThe equations share a form, but their numerators represent different physical quantities. First state whether you compare forces or displacements.",
              "hint": "A dimensionless ratio has meaning only when its input and output quantities are clear.",
              "rationale": {
                "whyThisMethod": "A dimensionless ratio has meaning only when its input and output quantities are clear."
              },
              "formulaSources": [
                {
                  "label": "Module 9: Vibration isolation",
                  "note": "The amplitude ratio under base excitation and the transmitted force ratio have the same form for this model."
                }
              ],
              "id": "gmd23u2q3-s1"
            },
            {
              "title": "Choose the isolation region",
              "content": "For the transmitted amplitude to be smaller than the input, we need $T<1$. Square both sides and simplify:\n\n$$1+(2\\zeta r)^2<(1-r^2)^2+(2\\zeta r)^2\\quad\\Rightarrow\\quad r>\\sqrt2.$$\n\nAt a given operating frequency, lower $\\omega_n=\\sqrt{k/m}$ with a softer spring or a larger mass. Within the isolation region, less damping gives lower transmissibility.\n\nHowever, the machine passes through resonance during startup or shutdown. Damping helps limit that peak. Choose damping with the operating stages, static deflection, and available travel in mind.",
              "hint": "More damping helps near resonance, but does not always help at high operating frequencies.",
              "rationale": {
                "whyThisMethod": "More damping helps near resonance, but does not always help at high operating frequencies."
              },
              "formulaSources": [
                {
                  "label": "Module 9: Vibration isolation",
                  "note": "Derived by requiring a transmission ratio below one, giving $r>\\sqrt2$."
                }
              ],
              "id": "gmd23u2q3-s2"
            },
            {
              "title": "Distinguish the two sensor ranges",
              "content": "Let $y$ be the sensor housing motion and $z=x-y$ the sensor mass's relative motion. The equation is\n\n$$m\\ddot z+c\\dot z+kz=-m\\ddot y.$$\n\nAn **accelerometer** operates far below its natural frequency, $r\\ll1$. The spring term dominates, so $z\\approx-\\ddot y/\\omega_n^2$. Relative motion represents acceleration. Design $\\omega_n$ to be high compared with the measurement range.\n\nA **displacement seismometer** operates far above its natural frequency, $r\\gg1$. The mass stays nearly still in absolute terms, so $z\\approx-y$. Design $\\omega_n$ to be low compared with the measurement range.\n\nBoth need calibration and a range well away from resonance; damping controls the response near the range limits.",
              "hint": "Sensors with the same physical form can measure different quantities by using different frequency ranges.",
              "rationale": {
                "whyThisMethod": "Sensors with the same physical form can measure different quantities by using different frequency ranges."
              },
              "formulaSources": [
                {
                  "label": "Module 10: Vibration measuring instruments",
                  "note": "Instrument relative displacement and the frequency limits for seismometers and accelerometers."
                }
              ],
              "id": "gmd23u2q3-s3"
            },
            {
              "title": "Separate physical frequencies from coordinate values",
              "content": "Let the old coordinates be $\\mathbf x=\\mathbf A\\mathbf q$, where $\\mathbf A$ is constant and invertible. The new matrices are\n\n$$\\mathbf M_q=\\mathbf A^T\\mathbf M\\mathbf A,\\qquad\\mathbf K_q=\\mathbf A^T\\mathbf K\\mathbf A.$$\n\nThe determinant changes by the factor $\\det(\\mathbf A)^2$, so its frequency roots stay fixed. The frequencies therefore remain $1$ and $5\\,\\text{Hz}$.\n\nThe mode vectors change according to $\\boldsymbol\\phi_q=\\mathbf A^{-1}\\boldsymbol\\phi_x$. The physical motion pattern stays the same, but the numerical ratios of its components generally change.",
              "hint": "Coordinates change how we write motion, not the physical properties of the system.",
              "rationale": {
                "whyThisMethod": "Coordinates change how we write motion, not the physical properties of the system."
              },
              "formulaSources": [
                {
                  "label": "Module 11: Two degrees of freedom",
                  "note": "Derived from the matrix equation with $x=Aq$: $M_q=A^TMA$ and $K_q=A^TKA$. The unchanged determinant roots follow from the proof in this solution, not from a formula stated on this page."
                }
              ],
              "id": "gmd23u2q3-s4"
            },
            {
              "title": "Give an example of a changed ratio",
              "content": "Choose the new coordinates $x_3=x_1+x_2$ and $x_4=x_2$. The new ratio is\n\n$$\\frac{X_3}{X_4}=\\frac{X_1+X_2}{X_2}=\\frac{X_1}{X_2}+1.$$\n\nThe first mode ratio changes from $0.5$ to $1.5$; the second changes from $-1$ to $0$. The frequencies remain $1$ and $5\\,\\text{Hz}$.\n\nWithout a definition of the new coordinates, we cannot give a unique ratio $X_3/X_4$.",
              "hint": "A transformation example shows why numerical ratios need not stay fixed.",
              "rationale": {
                "whyThisMethod": "A transformation example shows why numerical ratios need not stay fixed."
              },
              "formulaSources": [
                {
                  "label": "Module 11: Two degrees of freedom",
                  "note": "A mode shape depends on the coordinates in use. The example of changed mode components follows directly from the coordinate transformation in the previous step."
                }
              ],
              "id": "gmd23u2q3-s5"
            }
          ],
          "finalAnswer": "Isolation occurs at $r>\\sqrt2$. An accelerometer operates at $r\\ll1$; a displacement seismometer at $r\\gg1$. A valid coordinate change preserves the frequencies $1$ and $5\\,\\text{Hz}$ and the physical motion pattern, but changes the mode component values.",
          "takeaway": "Distinguish physical quantities from the numbers used to represent them: coordinates, phase, and the input ratio determine what an answer means.",
          "simulations": [
            {
              "title": "Base excitation and isolation",
              "caption": "Sample values for exploration; the drawing follows the system layout. FBD arrows show reference directions, not force magnitudes.",
              "params": [
                {
                  "label": "Frequency ratio r",
                  "key": "ratio"
                },
                {
                  "label": "Damping ratio ζ",
                  "key": "zeta"
                }
              ],
              "id": "gmd23u2q3-isolation"
            },
            {
              "title": "Relative motion of a vibration sensor",
              "caption": "Sample values for exploration; the drawing follows the system layout. FBD arrows show reference directions, not force magnitudes.",
              "params": [
                {
                  "label": "Frequency ratio r",
                  "key": "ratio"
                },
                {
                  "label": "Damping ratio ζ",
                  "key": "zeta"
                }
              ],
              "id": "gmd23u2q3-sensor"
            }
          ]
        },
        "gmd-2024-uts2-1": {
          "title": "Design a suspension for a sinusoidal road",
          "source": "Midterm 2 2024 · Problem 1",
          "exam": {
            "term": "Midterm 2"
          },
          "statement": "A car of mass $1500\\,\\text{kg}$ travels along a sinusoidal road with amplitude $Y=0.10\\,\\text{m}$ and wavelength $\\lambda=20\\,\\text{m}$ at speed $72\\,\\text{km/h}$. Use a mass on a spring and damper model to find the undamped stiffness limit that keeps the car amplitude below $1\\,\\text{cm}$. Then assess the static deflection and resonance speed.",
          "given": [
            "$m=1500\\,\\text{kg},\\ Y=0.10\\,\\text{m},\\ \\lambda=20\\,\\text{m},\\ v=72\\,\\text{km/h}$.",
            "Parts (c-e): $c=0,\\ g=10\\,\\text{m/s}^2,\\ X<0.01\\,\\text{m}$."
          ],
          "asked": "(a) Free body diagram. (b) Equation of motion. (c) Upper bound on k. (d) Static deflection and feasibility. (e) Critical speed.",
          "assumptions": [
            "Measure coordinates x and y from static equilibrium.",
            "The wheels follow the road without losing contact; the model omits wheel mass.",
            "The design part uses an undamped steady response."
          ],
          "steps": [
            {
              "title": "Convert the road wave to a frequency in time",
              "content": "The car speed in SI units is $v=72/3.6=20\\,\\text{m/s}$. The car passes one road wavelength every $\\lambda/v=1$ s, so\n\n$$f=\\frac v\\lambda=1\\,\\text{Hz},\\qquad\\omega=2\\pi\\frac v\\lambda=2\\pi\\,\\text{rad/s}.$$\n\nWe can choose the time origin so that $y(t)=Y\\sin\\omega t$. Road wavelength sets a distance; speed converts that distance into time.",
              "hint": "The excitation frequency comes from vehicle speed and road wavelength, not from the spring.",
              "rationale": {
                "whyThisMethod": "The excitation frequency comes from vehicle speed and road wavelength, not from the spring."
              },
              "formulaSources": [
                {
                  "label": "Midterm 2 2024 paper: photo of page 1",
                  "note": "Vehicle speed and road wavelength in question 1."
                },
                {
                  "label": "Module 9: Vibration isolation",
                  "note": "Road excitation relations $f=v/\\lambda$ and $\\omega=2\\pi v/\\lambda$."
                }
              ],
              "id": "gmd24u2q1-s1"
            },
            {
              "title": "Use relative motion for spring and damper forces",
              "content": "The spring responds to the position difference $x-y$, and the damper to the velocity difference $\\dot x-\\dot y$. On the free body diagram about equilibrium, write both dynamic forces and the inertia force $-m\\ddot x$:\n\n$$-k(x-y)-c(\\dot x-\\dot y)-m\\ddot x=0.$$\n\nThus,\n\n$$\\boxed{m\\ddot x+c\\dot x+kx=c\\dot y+ky}.$$\n\nWeight and the initial spring force cancel at static equilibrium. We still need weight later to calculate static deflection.",
              "hint": "Base motion changes the spring length through the difference between its ends' motions.",
              "rationale": {
                "whyThisMethod": "Base motion changes the spring length through the difference between its ends' motions.",
                "commonPitfall": "Using the spring force -kx would omit the road input."
              },
              "formulaSources": [
                {
                  "label": "Module 9: Vibration isolation",
                  "note": "The force balance uses displacement and velocity of the mass relative to the moving base."
                }
              ],
              "id": "gmd24u2q1-s2"
            },
            {
              "title": "Find the stiffness limit",
              "content": "For $c=0$, the absolute amplitude ratio of car motion to road motion is\n\n$$\\frac XY=\\frac1{|1-r^2|},\\qquad r^2=\\frac{m\\omega^2}{k}.$$\n\nThe target is $X/Y<0.01/0.10=0.1$. Since $r^2\\ge0$, the only region that satisfies it is $r^2>11$.\n\n$$\\boxed{0<k<\\frac{m\\omega^2}{11}=5383.42\\,\\text{N/m}}.$$\n\nThe value $5383.42$ is an **upper bound**, not a maximum value satisfying the strict inequality. Exactly at the bound, $X=1$ cm; choose $k$ slightly smaller to obtain $X<1$ cm.",
              "hint": "A requirement of less than must remain a strict inequality.",
              "rationale": {
                "whyThisMethod": "A requirement of less than must remain a strict inequality."
              },
              "formulaSources": [
                {
                  "label": "Module 9: Vibration isolation",
                  "note": "Derived from the base displacement ratio for the undamped model and the amplitude limit in the question."
                }
              ],
              "id": "gmd24u2q1-s3"
            },
            {
              "title": "Check the static deflection",
              "content": "The deflection due to weight is $\\Delta=mg/k$. At the stiffness bound:\n\n$$\\Delta_{\\mathrm{limit}}=\\frac{1500(10)}{5383.42}=2.78633\\,\\text{m}.$$\n\nFor $k$ that actually meets the target, $\\Delta>2.78633$ m. A deflection of nearly three meters does not fit the working travel of a typical car suspension.\n\nThe model therefore shows a design conflict: a very soft spring reduces absolute motion at the operating frequency but causes excessive static sag. We need to change the design or target rather than ignore this deflection.",
              "hint": "Assess the dynamic result alongside the need to support the static load.",
              "rationale": {
                "whyThisMethod": "Assess the dynamic result alongside the need to support the static load."
              },
              "formulaSources": [
                {
                  "label": "Module 2: Free vibration",
                  "note": "The relation among static deflection, mass, gravity, and stiffness."
                },
                {
                  "label": "Midterm 2 2024 paper: photo of page 1",
                  "note": "Question 1 states the gravity and mass values used."
                }
              ],
              "id": "gmd24u2q1-s4"
            },
            {
              "title": "Calculate the resonance speed",
              "content": "Without damping, resonance occurs when the road excitation frequency equals the natural frequency:\n\n$$\\frac{2\\pi v_{\\mathrm{critical}}}{\\lambda}=\\sqrt{\\frac{k}{m}}.$$\n\nFor the stiffness at the bound,\n\n$$\\boxed{v_{\\mathrm{critical}}=\\frac{\\lambda}{2\\pi}\\sqrt{\\frac{k}{m}}=\\frac{72}{\\sqrt{11}}=21.7088\\,\\text{km/h}}.$$\n\nChoosing a smaller $k$ also gives a lower critical speed. The undamped model has no finite steady amplitude exactly at resonance; its ideal amplitude grows with time.",
              "hint": "Speed sets the road frequency experienced by the car.",
              "rationale": {
                "whyThisMethod": "Speed sets the road frequency experienced by the car."
              },
              "formulaSources": [
                {
                  "label": "Module 9: Vibration isolation",
                  "note": "Find the resonance speed by equating the road excitation frequency to the natural frequency."
                }
              ],
              "id": "gmd24u2q1-s5"
            }
          ],
          "finalAnswer": "$$\\boxed{k<5383.42\\,\\text{N/m},\\qquad\\Delta>2.78633\\,\\text{m}}$$ At the stiffness bound, $v_{\\mathrm{critical}}=21.7088\\,\\text{km/h}$. Static deflection makes this undamped design impractical.",
          "takeaway": "Successful isolation at one speed does not by itself make a suspension suitable for carrying the load and passing through resonance.",
          "simulation": {
            "title": "Car body and sinusoidal road",
            "caption": "FBD arrows show reference directions. The graph and motion use the same time; motion is magnified only for display.",
            "params": [
              {
                "label": "Frequency ratio r",
                "key": "ratio"
              }
            ]
          }
        },
        "gmd-isolation-practice": {
          "title": "Practice: determine what is transmitted",
          "tags": [
            "isolation",
            "relative coordinates"
          ],
          "intro": "These original exercises check the input and output pair. Reference: [Module 9: Vibration Isolation, pp. 2 to 10](https://drive.google.com/file/d/18zS_l8SLGjvrNF4Zfa4ymut3uTiJ9i3l/view).",
          "questions": [
            {
              "prompt": "In sinusoidal motion, the spring force amplitude is $kX=30\\,\\text{N}$ and the damper force amplitude is $c\\omega X=40\\,\\text{N}$. What is the total dynamic force amplitude transmitted to the base?",
              "explanation": "$F_T=\\sqrt{30^2+40^2}=50\\,\\text{N}$.",
              "options": [
                {
                  "label": "$50\\,\\text{N}$",
                  "feedback": "Correct. The two components differ in phase by 90°, so combine them as the square root of the sum of their squares.",
                  "id": "gmd-isolation-pr-q1-o1"
                },
                {
                  "label": "$70\\,\\text{N}$",
                  "feedback": "Direct addition assumes both reach their peaks at the same time.",
                  "id": "gmd-isolation-pr-q1-o2"
                },
                {
                  "label": "$10\\,\\text{N}$",
                  "feedback": "Direct subtraction assumes they are always in opposite phase.",
                  "id": "gmd-isolation-pr-q1-o3"
                }
              ],
              "id": "gmd-isolation-pr-q1"
            },
            {
              "prompt": "The suspension's static deflection doubles while mass stays fixed. How does the natural frequency change?",
              "explanation": "You can use static deflection without knowing mass and stiffness separately.",
              "options": [
                {
                  "label": "It doubles.",
                  "feedback": "Greater static deflection indicates a softer spring.",
                  "id": "gmd-isolation-pr-q2-o1"
                },
                {
                  "label": "It becomes $1/\\sqrt2$ times its original value.",
                  "feedback": "Correct. $\\omega_n=\\sqrt{g/\\Delta}$.",
                  "id": "gmd-isolation-pr-q2-o2"
                },
                {
                  "label": "It stays the same.",
                  "feedback": "Effective stiffness changes if static deflection changes at fixed mass.",
                  "id": "gmd-isolation-pr-q2-o3"
                }
              ],
              "id": "gmd-isolation-pr-q2"
            },
            {
              "prompt": "The system operates at r = 3. Its speed slowly decreases. What should you check?",
              "explanation": "Isolation depends on frequency ratio and does not always improve as speed decreases.",
              "options": [
                {
                  "label": "Isolation must improve as speed decreases.",
                  "feedback": "Lowering r can leave the isolation region and approach resonance.",
                  "id": "gmd-isolation-pr-q3-o1"
                },
                {
                  "label": "Nothing changes because k stays fixed.",
                  "feedback": "The frequency ratio changes even though the spring stays the same.",
                  "id": "gmd-isolation-pr-q3-o2"
                },
                {
                  "label": "The speed path can pass through $r=\\sqrt2$ and then the resonance region.",
                  "feedback": "Correct. Assess the frequency change, not just the initial condition.",
                  "id": "gmd-isolation-pr-q3-o3"
                }
              ],
              "id": "gmd-isolation-pr-q3"
            }
          ],
          "guidedTasks": [
            {
              "title": "Correct the spring force for a moving base",
              "prompt": "The base moves by y(t), while the mass moves by x(t). Both are measured in a fixed frame.",
              "workSample": "Your classmate writes $m\\ddot x+c\\dot x+kx=0$ and claims that y does not affect the equation because there is no external force.",
              "question": {
                "prompt": "Which equation correctly includes the base's effect?",
                "explanation": "Base motion enters through spring and damper deformation even without a separate force on the mass.",
                "options": [
                  {
                    "label": "$m\\ddot x+c(\\dot x-\\dot y)+k(x-y)=0$",
                    "feedback": "Correct. Spring and damper forces use the relative motion of their two ends.",
                    "id": "gmd-isolation-guided-q-o1"
                  },
                  {
                    "label": "$m(\\ddot x-\\ddot y)+c\\dot x+kx=0$",
                    "feedback": "This form mixes relative acceleration with forces based on absolute position.",
                    "id": "gmd-isolation-guided-q-o2"
                  },
                  {
                    "label": "$m\\ddot x+c\\dot y+ky=0$",
                    "feedback": "Spring and damper forces do not depend on base motion alone.",
                    "id": "gmd-isolation-guided-q-o3"
                  }
                ]
              },
              "id": "gmd-isolation-guided"
            }
          ],
          "essayTasks": [
            {
              "title": "Explain the damping choice",
              "prompt": "A machine often passes through resonance during startup, then operates for long periods at $r=3$. Two options have the same mass and spring: option A uses $\\zeta=0{,}05$, and option B uses $\\zeta=0{,}30$. Compare transmissibility at $r=1$ and $r=3$. Explain why one option is not automatically better in every condition. State what other criteria you need before choosing.",
              "sections": [
                "Known and find",
                "Assumptions and model",
                "Analysis",
                "Results and checks"
              ],
              "hints": [
                "Distinguish startup needs from steady operation needs.",
                "Use $T_R=\\sqrt{[1+(2\\zeta r)^2]/[(1-r^2)^2+(2\\zeta r)^2]}$ at both r values.",
                "Compare the peak near resonance and transmission at r = 3, then state the displacement and force limits and the time spent passing through resonance."
              ],
              "rubric": [
                {
                  "label": "Criteria and model",
                  "fullCredit": "Defines transmissibility and distinguishes startup from operation.",
                  "commonPartialError": "Chooses an option before stating the measure being compared.",
                  "id": "gmd-isolation-essay-rubric-1"
                },
                {
                  "label": "Numerical comparison",
                  "fullCredit": "Calculates four dimensionless TR values.",
                  "commonPartialError": "Uses the fixed-force magnification factor without the transmissibility numerator.",
                  "id": "gmd-isolation-essay-rubric-2"
                },
                {
                  "label": "Explanation of the cause",
                  "fullCredit": "Explains that damping reduces the peak but can transmit more disturbance at high r.",
                  "commonPartialError": "Claims that damping always helps or always harms.",
                  "id": "gmd-isolation-essay-rubric-3"
                },
                {
                  "label": "Conditional decision",
                  "fullCredit": "Requires force and displacement limits, startup duration, speed variations, and mechanical limits before the final decision.",
                  "commonPartialError": "Calls one option best without stating criteria.",
                  "id": "gmd-isolation-essay-rubric-4"
                }
              ],
              "verifiedOutline": "At $r=1$, option A gives $T_R=\\sqrt{1+0{,}1^2}/0{,}1\\approx10{,}05$, while B gives $\\sqrt{1+0{,}6^2}/0{,}6\\approx1{,}944$. B reduces the response near resonance more effectively. At $r=3$, A gives $T_R\\approx0{,}1304$ and B gives $T_R\\approx0{,}2511$; A gives better steady isolation. We still need the support force limit, maximum displacement, time spent passing through resonance, and speed range. The steady value at r = 1 also does not directly predict the peak when frequency changes rapidly.",
              "id": "gmd-isolation-essay"
            }
          ]
        }
      }
    },
    "gmd-measurement": {
      "title": "Vibration instruments",
      "items": {
        "gmd-measurement-material": {
          "title": "Select an instrument for its frequency range",
          "tags": [
            "accelerometer",
            "seismometer",
            "error"
          ],
          "examHook": {
            "prompt": "Two sensors use a mass, spring, and damper. Why does one measure displacement while the other measures acceleration?",
            "targetOutcome": "You can relate sensor relative motion to the measured quantity and check amplitude and phase errors."
          },
          "keyFormula": {
            "label": "Relative motion of the sensor mass",
            "note": "A seismometer uses large r; an accelerometer uses small r. The range must meet the allowed error."
          },
          "body": "The sensor housing follows the motion of the object we measure. The mass inside can move relative to that housing. We read this **relative motion** $z=x-y$, then convert it to displacement or acceleration according to the frequency range.\n\n### Example: accurate amplitude does not guarantee correct phase\n\nThis learning example uses an accelerometer with $f_n=100\\,\\text{Hz}$ and $\\zeta=0{,}7$. The input frequency is $20\\,\\text{Hz}$, so $r=0{,}2$.\n\n1. The gain relative to the acceleration calibration is $G_a=1/\\sqrt{(1-r^2)^2+(2\\zeta r)^2}$.\n2. For these data, the denominator is $\\sqrt{0{,}96^2+0{,}28^2}=1$. The ideal amplitude error is therefore zero at this point.\n3. However, the phase difference $\\phi=\\operatorname{atan2}(0{,}28,0{,}96)=16{,}26^\\circ$ remains.\n\nFor acceleration amplitude $a=4\\,\\text{m/s}^2$, $Z=a/\\omega_n^2$ gives:\n\n$$\\boxed{Z=10{,}13\\,\\mu\\text{m}}$$\n\nWe cannot call the sensor perfect based on its amplitude error at one point. Check the full frequency range, phase, and mechanical limits.\n\nReference: [Module 10: Vibration Measuring Instruments, pp. 2 to 10](https://drive.google.com/file/d/1S_tqChuQnN_ea6APY9B7PTM-QRbIBGWn/view).",
          "microUnits": [
            {
              "title": "Start with the relative motion the sensor reads",
              "intuition": "The spring and damper respond to the mass displacement relative to the sensor housing. Use this coordinate so the equation directly shows the sensor's mechanical output.",
              "formal": "With $z=x-y$, the equation becomes $m\\ddot z+c\\dot z+kz=-m\\ddot y$. For $y=Y\\sin\\omega t$, the right side is $m\\omega^2Y\\sin\\omega t$. Thus $Z/Y=r^2/D$, with $D=\\sqrt{(1-r^2)^2+(2\\zeta r)^2}$.",
              "validityBounds": "Z is the relative amplitude, not the mass's absolute amplitude X. Subtracting the amplitudes X − Y does not give Z unless their phase relation permits it.",
              "decisionCheck": {
                "prompt": "The sensor reads the distance between its internal mass and housing. Which quantity fits this reading?",
                "explanation": "First establish what the sensor actually measures.",
                "options": [
                  {
                    "label": "$z=x-y$",
                    "feedback": "Correct. The mechanical reading depends on the relative positions of the two parts.",
                    "id": "gmd-measurement-u1-q-o1"
                  },
                  {
                    "label": "$x+y$",
                    "feedback": "Adding positions does not give the change in relative distance.",
                    "id": "gmd-measurement-u1-q-o2"
                  },
                  {
                    "label": "Only $x$",
                    "feedback": "The mass's absolute position differs from its distance relative to the housing.",
                    "id": "gmd-measurement-u1-q-o3"
                  }
                ]
              },
              "id": "gmd-measurement-u1"
            },
            {
              "title": "Use a low natural frequency to measure displacement",
              "intuition": "When the housing moves at a frequency far above the sensor's natural frequency, the internal mass tends to move less. Its relative displacement approaches the housing motion with the opposite sign.",
              "formal": "For $r=\\omega/\\omega_n\\gg1$, $Z/Y\\to1$ and $z\\approx-y$. A **seismometer** uses this condition to estimate base displacement. A small $\\omega_n$ makes it easier to reach a range with large r.",
              "validityBounds": "An approximation needs a stated error. Use the exact formula if the frequency ratio is not large enough or the required precision is high.",
              "decisionCheck": {
                "prompt": "You want to measure displacement at a low frequency using the seismometer principle. Which change helps?",
                "explanation": "A seismometer needs large r, rather than operation near resonance.",
                "options": [
                  {
                    "label": "Raise the natural frequency far above the input frequency.",
                    "feedback": "This condition instead approaches the accelerometer range.",
                    "id": "gmd-measurement-u2-q-o1"
                  },
                  {
                    "label": "Lower the sensor's natural frequency.",
                    "feedback": "Correct. The ratio of input frequency to natural frequency becomes larger.",
                    "id": "gmd-measurement-u2-q-o2"
                  },
                  {
                    "label": "Match the natural frequency to the input frequency.",
                    "feedback": "Resonance creates large errors and a very sensitive response.",
                    "id": "gmd-measurement-u2-q-o3"
                  }
                ]
              },
              "id": "gmd-measurement-u2"
            },
            {
              "title": "Use a high natural frequency to measure acceleration",
              "intuition": "When the input motion is much slower than the sensor's dynamics, the spring term dominates the relative motion equation. The spring force then balances the force due to housing acceleration.",
              "formal": "For $r\\ll1$, $z\\approx-\\ddot y/\\omega_n^2$. For sinusoidal motion, $Z\\approx a/\\omega_n^2$ with acceleration amplitude $a=\\omega^2Y$. The gain relative to this calibration is $G_a=1/D$. The units are m/s² for $a$, m for $Z$, and rad/s for $\\omega_n$.",
              "validityBounds": "A higher natural frequency widens the range but reduces relative displacement for the same acceleration. Amplitude error uses |Ga − 1|.",
              "decisionCheck": {
                "prompt": "An accelerometer's natural frequency doubles. For the same acceleration at small r, what happens to relative displacement?",
                "explanation": "Frequency range and displacement sensitivity have different design consequences.",
                "options": [
                  {
                    "label": "It doubles.",
                    "feedback": "Displacement is inversely proportional to the square of natural frequency.",
                    "id": "gmd-measurement-u3-q-o1"
                  },
                  {
                    "label": "It halves.",
                    "feedback": "This answer has not accounted for the squared factor.",
                    "id": "gmd-measurement-u3-q-o2"
                  },
                  {
                    "label": "It becomes one quarter.",
                    "feedback": "Correct. $Z\\approx a/\\omega_n^2$.",
                    "id": "gmd-measurement-u3-q-o3"
                  }
                ]
              },
              "id": "gmd-measurement-u3"
            },
            {
              "title": "Find the range that meets the error limit, not just one root",
              "intuition": "A gain curve can rise and then fall. One error value can intersect the curve more than once. We need a continuous frequency range connected to the intended operating point.",
              "formal": "The amplitude error requirement $\\varepsilon$ is $|G_a(r)-1|\\le\\varepsilon$. Test both bounds $G_a=1+\\varepsilon$ and $G_a=1-\\varepsilon$, then check the intervals. For weak damping, we can also estimate the quality factor $Q\\approx1/(2\\zeta)$ from the half-power bandwidth.",
              "validityBounds": "Estimating Q from bandwidth requires a sufficiently sharp peak and suitable excitation. Do not assume all roots of a boundary equation define one continuous measurement range.",
              "decisionCheck": {
                "prompt": "The 1% error boundary equation gives two frequencies. What comes next?",
                "explanation": "We solve an inequality across intervals, not just an equation at individual points.",
                "options": [
                  {
                    "label": "Check the curve between and outside the roots before choosing a range.",
                    "feedback": "Correct. The roots alone do not show which regions satisfy the inequality.",
                    "id": "gmd-measurement-u4-q-o1"
                  },
                  {
                    "label": "Choose the largest root without checking.",
                    "feedback": "Part of the range before the largest root may exceed the error limit.",
                    "id": "gmd-measurement-u4-q-o2"
                  },
                  {
                    "label": "Average the two roots.",
                    "feedback": "The average of the roots has no meaning as an error bound.",
                    "id": "gmd-measurement-u4-q-o3"
                  }
                ]
              },
              "id": "gmd-measurement-u4"
            }
          ],
          "checkpoints": [
            "I choose large or small r to suit the measured quantity.",
            "I calculate error relative to the correct calibration.",
            "I distinguish amplitude accuracy from phase accuracy."
          ],
          "simulation": {
            "title": "Relative motion of a vibration sensor",
            "caption": "Sample values for exploration; the drawing follows the system layout. FBD arrows show reference directions, not force magnitudes.",
            "params": [
              {
                "label": "Frequency ratio r",
                "key": "ratio"
              },
              {
                "label": "Damping ratio ζ",
                "key": "zeta"
              }
            ]
          }
        },
        "gmd-2024-uts2-3": {
          "title": "Read speed and phase from rotor data",
          "source": "Midterm 2 2024 · Problem 3",
          "exam": {
            "term": "Midterm 2"
          },
          "statement": "The rotational reference signal marks $0.180$ and $0.207\\,\\text{s}$ at two successive events. The acceleration curve has a trough at $0.184\\,\\text{s}$. Find the rotational speed and phase difference that the graph supports. Then explain the shapes of the unbalance force and amplitude curves against speed, and how to measure natural frequency.",
          "given": [
            "Two rotation markers: $t_1=0.180\\,\\text{s}$ and $t_2=0.207\\,\\text{s}$.",
            "Acceleration trough: $t_a=0.184\\,\\text{s}$, $a\\approx-11.8146\\,\\text{m/s}^2$."
          ],
          "asked": "(a-i) Rotor speed. (a-ii) Phase difference. (b) Two graphs and their meanings. (c) How to obtain natural frequency.",
          "assumptions": [
            "The reference signal gives one event per revolution.",
            "The time markers are rounded readings.",
            "The amplitude graph uses a one-degree-of-freedom model with an unbalanced mass and viscous damping."
          ],
          "sourceNotes": [
            "The lower graph measures acceleration. The phase value 53.3° describes the time difference from a rotation marker to an acceleration trough. Finding absolute displacement phase requires the sensor direction, polarity, and reference definition."
          ],
          "steps": [
            {
              "title": "Calculate the time for one revolution",
              "content": "One interval between probe events represents one revolution:\n\n$$T=0.207-0.180=0.027\\,\\text{s}.$$\n\n$$f=\\frac1T=37.0370\\,\\text{Hz},\\quad n=60f=2222.22\\,\\text{rpm},\\quad\\omega=2\\pi f=232.711\\,\\text{rad/s}.$$\n\nThe result is an estimate from the graph labels. If the probe gives more than one pulse per revolution, divide by that pulse count as well.",
              "hint": "Pulse frequency gives rotational frequency only after you know the number of pulses per revolution.",
              "rationale": {
                "whyThisMethod": "Pulse frequency gives rotational frequency only after you know the number of pulses per revolution."
              },
              "formulaSources": [
                {
                  "label": "Midterm 2 2024 paper: photo of page 2",
                  "note": "Read the interval between trigger pulses from the graph in question 3; its precision follows the graph."
                },
                {
                  "label": "Module 2: Free vibration",
                  "note": "The relation between period and frequency; multiply revolutions per second by 60 to obtain revolutions per minute."
                }
              ],
              "id": "gmd24u2q3-s1"
            },
            {
              "title": "Convert a time delay to a phase angle",
              "content": "The acceleration trough arrives $\\Delta t=0.184-0.180=0.004$ s after the reference event.\n\n$$\\boxed{\\Delta\\phi=360^\\circ\\frac{\\Delta t}{T}=360^\\circ\\frac{0.004}{0.027}=53.33^\\circ}.$$\n\nThe graph directly supports this statement: **the acceleration trough lags the rotation marker by about 53.3°**.\n\nFor harmonic motion, $a=-\\omega^2x$. Acceleration and displacement therefore differ in phase by $180^\\circ$. We cannot label the earlier angle as displacement phase relative to force without defining an additional reference.",
              "hint": "A phase angle must name the two events or signals it compares.",
              "rationale": {
                "whyThisMethod": "A phase angle must name the two events or signals it compares."
              },
              "formulaSources": [
                {
                  "label": "Midterm 2 2024 paper: photo of page 2",
                  "note": "The interval from the trigger to the acceleration trough in question 3's graph. This phase uses the trigger as its reference; displacement phase is not directly known."
                },
                {
                  "label": "Module 2: Free vibration",
                  "note": "Derived from the phase of one cycle and the phase difference between acceleration and displacement."
                }
              ],
              "id": "gmd24u2q3-s2"
            },
            {
              "title": "Plot the unbalance force",
              "content": "An unbalanced mass $m_u$ at eccentricity $e$ gives force amplitude\n\n$$F_0=m_ue\\omega^2.$$\n\nThe curve against $\\omega$ is a parabola starting at zero. Doubling the rotational speed quadruples the force. This force keeps rising; the **source force** has no resonance peak.\n\nIn a dimensionless graph with $r=\\omega/\\omega_n$, the value is $F_0/(m_ue\\omega_n^2)=r^2$.",
              "hint": "Distinguish the force the rotor generates from the structure's response to that force.",
              "rationale": {
                "whyThisMethod": "Distinguish the force the rotor generates from the structure's response to that force."
              },
              "formulaSources": [
                {
                  "label": "Module 8: Rotating unbalance",
                  "note": "The harmonic force from an eccentric mass and the total mass used in the equation of motion."
                }
              ],
              "id": "gmd24u2q3-s3"
            },
            {
              "title": "Plot the machine's amplitude response",
              "content": "For total mass $M$, the steady response has amplitude\n\n$$X=\\frac{m_ue}{M}\\frac{r^2}{\\sqrt{(1-r^2)^2+(2\\zeta r)^2}}.$$\n\nAs $r\\to0$, the amplitude tends to zero. Near the natural frequency, the amplitude can peak. As $r\\to\\infty$, $X\\to m_ue/M$.\n\nFor $\\zeta<1/\\sqrt2$, the unbalance response curve peaks at $r=1/\\sqrt{1-2\\zeta^2}$, slightly **above** one. This differs from a harmonic force with fixed amplitude, whose response peaks slightly below one.\n\nAt $\\zeta=0$, the model has no finite steady response at $r=1$.",
              "hint": "The unbalance force grows as speed rises, which changes the peak location.",
              "rationale": {
                "whyThisMethod": "The unbalance force grows as speed rises, which changes the peak location."
              },
              "formulaSources": [
                {
                  "label": "Module 8: Rotating unbalance",
                  "note": "The amplitude response to rotating unbalance; the squared frequency ratio appears in the numerator."
                }
              ],
              "id": "gmd24u2q3-s4"
            },
            {
              "title": "Measure natural frequency with the correct reference",
              "content": "In a free vibration test, apply a small disturbance and record the response after the disturbance ends. Measure $T_d$ over several cycles and $\\zeta$ from peak decay:\n\n$$\\omega_n=\\frac{2\\pi}{T_d\\sqrt{1-\\zeta^2}}.$$\n\nIn a rotor test, change speed slowly and fit the amplitude curve to the unbalance model. Do not equate the peak speed directly to $\\omega_n$ if damping is not small.\n\nThe course sources do not include a detailed lab procedure. These two methods explain the measurement principles; follow the procedures and instrument calibration actually used in class.",
              "hint": "Distinguish the peak frequency in a forced test from the natural frequency.",
              "rationale": {
                "whyThisMethod": "Distinguish the peak frequency in a forced test from the natural frequency."
              },
              "formulaSources": [
                {
                  "label": "Module 5: Viscous damping",
                  "note": "The free response period gives the damped frequency; correct it to obtain natural frequency."
                },
                {
                  "label": "Module 6.1 - Logarithmic decrement",
                  "note": "Free response peak ratios can provide the damping value."
                },
                {
                  "label": "Module 7: Harmonic forced vibration",
                  "note": "The peak frequency correction in a forced test follows from the amplitude function; the peak is not always exactly at natural frequency."
                }
              ],
              "id": "gmd24u2q3-s5"
            }
          ],
          "finalAnswer": "$$\\boxed{n\\approx2222\\,\\text{rpm},\\qquad\\Delta\\phi\\approx53.3^\\circ}$$ That phase compares a rotation marker with an acceleration trough. The unbalance force grows as $\\omega^2$; the machine amplitude can peak and then approach $m_ue/M$.",
          "takeaway": "A graph must identify its axis quantities and phase reference. The source force curve differs from the response curve.",
          "simulation": {
            "title": "Rotating unbalance",
            "caption": "Sample values for exploration; the drawing follows the system layout. FBD arrows show reference directions, not force magnitudes.",
            "params": [
              {
                "label": "Frequency ratio r",
                "key": "ratio"
              },
              {
                "label": "Damping ratio ζ",
                "key": "zeta"
              }
            ]
          }
        },
        "gmd-measurement-practice": {
          "title": "Practice: assess a measurement against its error limit",
          "tags": [
            "sensor",
            "dynamic error"
          ],
          "intro": "These original exercises check whether sensor readings match the requested quantity. Reference: [Module 10: Vibration Measuring Instruments, pp. 2 to 10](https://drive.google.com/file/d/1S_tqChuQnN_ea6APY9B7PTM-QRbIBGWn/view).",
          "questions": [
            {
              "prompt": "Sinusoidal sensor data give a peak-to-peak relative displacement of 4 mm. What amplitude Z belongs in the formula?",
              "explanation": "Check the type of measurement before using the response function.",
              "options": [
                {
                  "label": "$4\\,\\text{mm}$",
                  "feedback": "A peak-to-peak value spans two amplitudes.",
                  "id": "gmd-measurement-pr-q1-o1"
                },
                {
                  "label": "$2\\,\\text{mm}$",
                  "feedback": "Correct. Amplitude is half the peak-to-peak distance.",
                  "id": "gmd-measurement-pr-q1-o2"
                },
                {
                  "label": "$4\\sqrt2\\,\\text{mm}$",
                  "feedback": "The factor $\\sqrt2$ relates amplitude to RMS, not to peak-to-peak value.",
                  "id": "gmd-measurement-pr-q1-o3"
                }
              ],
              "id": "gmd-measurement-pr-q1"
            },
            {
              "prompt": "The input and natural frequencies are both given in Hz. How do you calculate r?",
              "explanation": "$r=\\omega/\\omega_n=(2\\pi f)/(2\\pi f_n)=f/f_n$. However, the formula $a/\\omega_n^2$ still uses rad/s.",
              "options": [
                {
                  "label": "Use $r=f/f_n$ directly.",
                  "feedback": "Correct. The factors of 2π cancel in the ratio.",
                  "id": "gmd-measurement-pr-q2-o1"
                },
                {
                  "label": "$r=2\\pi f/f_n$",
                  "feedback": "This formula mixes rad/s in the numerator with Hz in the denominator.",
                  "id": "gmd-measurement-pr-q2-o2"
                },
                {
                  "label": "$r=f/(2\\pi f_n)$",
                  "feedback": "Both frequencies must use the same units before division.",
                  "id": "gmd-measurement-pr-q2-o3"
                }
              ],
              "id": "gmd-measurement-pr-q2"
            },
            {
              "prompt": "A sensor has a small amplitude error at one frequency. What else should you check to reproduce a waveform well?",
              "explanation": "Dynamic calibration must suit the frequency range you actually use.",
              "options": [
                {
                  "label": "Nothing else; amplitude is enough.",
                  "feedback": "Waveform shape also depends on the phase of each frequency component.",
                  "id": "gmd-measurement-pr-q3-o1"
                },
                {
                  "label": "Only the graph color.",
                  "feedback": "Color does not determine measurement accuracy.",
                  "id": "gmd-measurement-pr-q3-o2"
                },
                {
                  "label": "Phase error and gain across the full signal range.",
                  "feedback": "Correct. A response at one point does not represent a signal with many frequencies.",
                  "id": "gmd-measurement-pr-q3-o3"
                }
              ],
              "id": "gmd-measurement-pr-q3"
            }
          ],
          "guidedTasks": [
            {
              "title": "Convert relative output to acceleration",
              "prompt": "The sensor operates at small r. Its mechanical calibration follows z ≈ −ÿ/ωn².",
              "workSample": "The measured relative amplitude is $Z$. The estimated acceleration amplitude is $a\\approx[\\ldots]$.",
              "question": {
                "prompt": "Fill the gap with the correct expression.",
                "explanation": "Checking units helps distinguish multiplication from division.",
                "options": [
                  {
                    "label": "$Z/\\omega_n^2$",
                    "feedback": "The resulting unit is m s², not acceleration.",
                    "id": "gmd-measurement-guided-q-o1"
                  },
                  {
                    "label": "$\\omega_n^2Z$",
                    "feedback": "Correct. The units s⁻² × m give m/s².",
                    "id": "gmd-measurement-guided-q-o2"
                  },
                  {
                    "label": "$\\omega_n Z$",
                    "feedback": "The resulting unit describes velocity, not acceleration.",
                    "id": "gmd-measurement-guided-q-o3"
                  }
                ]
              },
              "id": "gmd-measurement-guided"
            }
          ],
          "essayTasks": [
            {
              "title": "Check the sensor range, not just one value",
              "prompt": "An accelerometer has $f_n=100\\,\\text{Hz}$ and $\\zeta=0{,}7$. It will measure sinusoids from 0 to 20 Hz. Explain its output model. Check whether the mechanical amplitude error stays below 1% across the whole range. Then explain why this result does not guarantee a small phase error. At 20 Hz, the acceleration amplitude is $4\\,\\text{m/s}^2$; find the relative motion amplitude.",
              "sections": [
                "Known and find",
                "Assumptions and model",
                "Analysis",
                "Results and checks"
              ],
              "hints": [
                "Convert the frequency range to a range of r, and choose the gain relative to acceleration calibration.",
                "Use $G_a=1/\\sqrt{(1-r^2)^2+(1{,}4r)^2}$. Check the endpoints and any interior extrema.",
                "Find the maximum Ga from its denominator, then use atan2 for phase and $Z=G_a a/\\omega_n^2$ for relative motion."
              ],
              "rubric": [
                {
                  "label": "Output definition",
                  "fullCredit": "Uses relative motion z and gain Ga relative to acceleration, not X/Y.",
                  "commonPartialError": "Uses the seismometer ratio as the acceleration calibration gain.",
                  "id": "gmd-measurement-essay-rubric-1"
                },
                {
                  "label": "Checking the full range",
                  "fullCredit": "Checks from $r=0$ to $0{,}2$, including the maximum near $r=\\sqrt{0{,}02}$.",
                  "commonPartialError": "Checks only the highest frequency and assumes all frequencies meet the limit.",
                  "id": "gmd-measurement-essay-rubric-2"
                },
                {
                  "label": "Phase and displacement",
                  "fullCredit": "Calculates a phase of about 16.26° and Z of about 10.13 μm at 20 Hz.",
                  "commonPartialError": "Enters 100 Hz directly as ωn or ignores phase.",
                  "id": "gmd-measurement-essay-rubric-3"
                },
                {
                  "label": "Limits of the conclusion",
                  "fullCredit": "States that the result describes an ideal mechanical model; noise, electronics, and travel limits remain unassessed.",
                  "commonPartialError": "Claims the instrument's total accuracy must be 1%.",
                  "id": "gmd-measurement-essay-rubric-4"
                }
              ],
              "verifiedOutline": "The range runs from $r=0$ to $0{,}2$. The squared denominator $D^2=(1-r^2)^2+1{,}96r^2=1-0{,}04r^2+r^4$ reaches its minimum at $r^2=0{,}02$. Thus $G_{a,\\max}=1/\\sqrt{0{,}9996}\\approx1{,}0002001$, or a maximum error of about $0{,}0200\\%$, below 1%. At r = 0.2, Ga = 1, but the phase lag is $\\operatorname{atan2}(0{,}28,0{,}96)=16{,}26^\\circ$. With $\\omega_n=2\\pi(100)$, $Z=4/\\omega_n^2=10{,}13\\,\\mu\\text{m}$. This conclusion covers only the ideal mechanical model; noise, electronics, and travel limits need other data.",
              "id": "gmd-measurement-essay"
            }
          ]
        }
      }
    },
    "gmd-modes": {
      "title": "Two degrees of freedom and mode shapes",
      "items": {
        "gmd-modes-material": {
          "title": "Find two frequencies and their motion patterns",
          "tags": [
            "two DOF",
            "mode shape",
            "matrix"
          ],
          "examHook": {
            "prompt": "Two masses joined by a spring can move in the same or opposite directions. Why do these two patterns have different frequencies?",
            "targetOutcome": "You can form the mass and stiffness matrices, find two frequencies, and interpret the motion ratio in each mode."
          },
          "keyFormula": {
            "label": "The eigenvalue problem for free vibration",
            "note": "Pair each frequency with a motion pattern that satisfies the matrix equation."
          },
          "body": "Two independent coordinates require two equations of motion. The coupling spring links those equations. A **vibration mode** is a pattern with fixed displacement ratios as the system oscillates at one of its natural frequencies.\n\n### Example: two identical masses and three identical springs\n\nBoth masses $m=2\\,\\text{kg}$ lie between two walls. Each outer spring and the coupling spring has $k=200\\,\\text{N/m}$.\n\n1. For the first mass, the total spring force is $-kx_1-k(x_1-x_2)$. The second mass has a matching equation.\n2. We obtain $\\mathbf M=2\\mathbf I$ and $\\mathbf K=\\begin{bmatrix}400&-200\\\\-200&400\\end{bmatrix}$.\n3. The characteristic equation is $(400-2\\omega^2)^2-200^2=0$. Its two roots give:\n\n$$\\boxed{\\omega_1=10\\,\\text{rad/s},\\quad\\boldsymbol\\phi_1=\\begin{bmatrix}1\\\\1\\end{bmatrix};\\qquad\\omega_2=17{,}32\\,\\text{rad/s},\\quad\\boldsymbol\\phi_2=\\begin{bmatrix}1\\\\-1\\end{bmatrix}}$$\n\nIn the first mode, both masses move together, so the middle spring does not stretch. In the second mode, the middle spring stretches more. The effective stiffness is greater, so the frequency is higher.\n\n### Correcting the translation and rotation formulas\n\nFor a rigid body with springs at distances $l_1$ and $l_2$, use $U=\\frac12k_1(x-l_1\\theta)^2+\\frac12k_2(x+l_2\\theta)^2$. The results are $K_{x\\theta}=-k_1l_1+k_2l_2$ and $K_{\\theta\\theta}=k_1l_1^2+k_2l_2^2$. Some lines on pages 10 to 12 of Module 11 omit signs or squares. This energy expression keeps the result consistent.\n\nReference: [Module 11: Free Vibration with Two Degrees of Freedom, pages 3 to 12](https://drive.google.com/file/d/101JZj4sRgKEgocWW6jS8pTCoYfh9Ide9/view).",
          "microUnits": [
            {
              "title": "Use relative deformation for the coupling spring",
              "intuition": "The coupling spring stretches because the two masses move by different amounts. If both move together, the spring gains no extension. The forces at its two ends always act in opposite directions.",
              "formal": "For the arrangement wall, $k_1$, $m_1$, $k_2$, $m_2$, $k_3$, wall, $$\\mathbf M=\\begin{bmatrix}m_1&0\\\\0&m_2\\end{bmatrix},\\quad\\mathbf K=\\begin{bmatrix}k_1+k_2&-k_2\\\\-k_2&k_2+k_3\\end{bmatrix}.$$ The coordinates $\\mathbf q=[x_1,x_2]^T$ share the same positive direction.",
              "validityBounds": "A conservative spring system must have a symmetric stiffness matrix when its coordinates are consistent. The cross-term signs follow from relative deformation, not memorization.",
              "decisionCheck": {
                "prompt": "If $x_1=x_2$, what dynamic force does the coupling spring exert on each mass?",
                "explanation": "Checking motion in the same direction is a quick way to check the coupling-force signs.",
                "options": [
                  {
                    "label": "$k_2x_1$",
                    "feedback": "The coupling spring responds to the difference in displacement, not the absolute displacement.",
                    "id": "gmd-modes-u1-q-o1"
                  },
                  {
                    "label": "Zero.",
                    "feedback": "Correct. $k_2(x_1-x_2)=0$.",
                    "id": "gmd-modes-u1-q-o2"
                  },
                  {
                    "label": "$2k_2x_1$",
                    "feedback": "This value applies to equal motion in opposite directions, not in the same direction.",
                    "id": "gmd-modes-u1-q-o3"
                  }
                ]
              },
              "id": "gmd-modes-u1"
            },
            {
              "title": "Find ω² first, then take the positive square root",
              "intuition": "We assume that all coordinates in one mode oscillate at the same frequency. A harmonic substitution turns the differential equations into a matrix equation.",
              "formal": "Take $\\mathbf q=\\boldsymbol\\phi\\cos\\omega t$. The result is $(\\mathbf K-\\omega^2\\mathbf M)\\boldsymbol\\phi=\\mathbf0$. A nonzero solution requires a zero determinant. Define $\\lambda=\\omega^2$ to make the quadratic equation easier to read; then $\\omega=\\sqrt\\lambda$.",
              "validityBounds": "The eigenvalue λ has units of s⁻², not rad/s. A negative value indicates an unstable model, not a real oscillation frequency.",
              "decisionCheck": {
                "prompt": "The characteristic equation gives $\\lambda_1=100\\,\\text{s}^{-2}$. What is the first angular frequency?",
                "explanation": "Write the definition of λ beside the equation so you don't mix up the units.",
                "options": [
                  {
                    "label": "$100\\,\\text{rad/s}$",
                    "feedback": "The root of the equation is ω², so you still need its square root.",
                    "id": "gmd-modes-u2-q-o1"
                  },
                  {
                    "label": "$100/(2\\pi)\\,\\text{Hz}$",
                    "feedback": "Convert to Hz after taking the square root of λ.",
                    "id": "gmd-modes-u2-q-o2"
                  },
                  {
                    "label": "$10\\,\\text{rad/s}$",
                    "feedback": "Correct. $\\omega_1=\\sqrt{\\lambda_1}$.",
                    "id": "gmd-modes-u2-q-o3"
                  }
                ]
              },
              "id": "gmd-modes-u2"
            },
            {
              "title": "Interpret the mode's ratio, signs, and scale",
              "intuition": "A mode vector gives the relative motion. We can multiply the whole vector by any constant because the initial conditions still determine the response amplitude.",
              "formal": "For one root $\\omega_j$, find $X_2/X_1$ from either matrix row. A positive ratio means the same direction; a negative ratio means opposite directions. The vectors $[1,-2]^T$ and $[-0{,}5,1]^T$ represent the same mode.",
              "validityBounds": "Changing the sign of the whole vector does not change the mode. If one component is zero, choose another normalization to avoid dividing by zero.",
              "decisionCheck": {
                "prompt": "Two answers give the modes [1, −2] and [−0.5, 1]. Do they conflict?",
                "explanation": "Multiply the first vector by −0.5 to obtain the second.",
                "options": [
                  {
                    "label": "No; the second vector is a multiple of the first.",
                    "feedback": "Correct. Their motion ratios match; only the scale and overall sign change.",
                    "id": "gmd-modes-u3-q-o1"
                  },
                  {
                    "label": "Yes; one is positive and the other is negative.",
                    "feedback": "You can choose the vector's overall sign. The relative signs of its components matter.",
                    "id": "gmd-modes-u3-q-o2"
                  },
                  {
                    "label": "Yes; a mode must always have an amplitude of one meter.",
                    "feedback": "Mode normalization does not set the physical amplitude of motion.",
                    "id": "gmd-modes-u3-q-o3"
                  }
                ]
              },
              "id": "gmd-modes-u3"
            },
            {
              "title": "Combine modes to match the initial conditions",
              "intuition": "General motion usually contains both modes. The system moves in just one mode only when its initial displacement and velocity match that mode's pattern.",
              "formal": "Write $\\mathbf q(t)=\\sum_{j=1}^2\\boldsymbol\\phi_j[A_j\\cos\\omega_jt+B_j\\sin\\omega_jt]$. For the two-mass example, $\\mathbf q(0)=[0{,}02,0]^T\\,\\text{m}$ and zero velocity give $A_1=A_2=0{,}01\\,\\text{m}$ and $B_1=B_2=0$.",
              "validityBounds": "An undamped free-vibration mode does not directly give the forced-response amplitude ratio at an arbitrary frequency.",
              "decisionCheck": {
                "prompt": "In a symmetric system, both masses start with equal displacements and zero velocity. Which mode is active?",
                "explanation": "The initial conditions select the modal weights; they do not change the system's natural frequencies.",
                "options": [
                  {
                    "label": "Only the opposite-direction mode.",
                    "feedback": "The initial displacements point in the same direction and match the first mode.",
                    "id": "gmd-modes-u4-q-o1"
                  },
                  {
                    "label": "Only the same-direction mode.",
                    "feedback": "Correct. The initial conditions are a multiple of [1, 1].",
                    "id": "gmd-modes-u4-q-o2"
                  },
                  {
                    "label": "Always both modes with equal weights.",
                    "feedback": "General initial conditions require both modes. Initial conditions aligned with one mode do not.",
                    "id": "gmd-modes-u4-q-o3"
                  }
                ]
              },
              "id": "gmd-modes-u4"
            }
          ],
          "checkpoints": [
            "I form the spring forces from displacement differences.",
            "I take the square root of λ to obtain ω.",
            "I read the mode's relative signs and check both initial conditions."
          ],
          "simulation": {
            "title": "Two vibration modes",
            "caption": "Sample values for exploration; the drawing follows the system layout. FBD arrows show reference directions, not force magnitudes.",
            "params": [
              {
                "label": "Mode",
                "key": "mode"
              }
            ]
          }
        },
        "gmd-2023-uts2-2": {
          "title": "Rotating cylinder connected to a sliding mass",
          "source": "Midterm 2 2023 · Problem 2",
          "exam": {
            "term": "Midterm 2"
          },
          "statement": "A sliding mass $m$ moves to the right with coordinate $x$. A cylinder with a fixed center rotates clockwise through angle $\\theta$ and has inertia $J_G=mR^2$. Spring $2k$ connects the cylinder's top point to the mass; spring $k$ connects the mass to the right wall. Torsional spring $k_T=kR^2$ restrains the cylinder. Find the motion matrices, natural frequencies, and modal ratios $X/\\Theta$.",
          "given": [
            "$J_G=mR^2,\\quad k_T=kR^2$.",
            "Coupling spring $2k$; spring from the mass to the wall $k$."
          ],
          "asked": "(a) A free-body diagram for each body. (b) The motion matrices. (c) Two natural frequencies. (d) Each mode's mass-displacement to angle ratio.",
          "assumptions": [
            "Small vibrations; no damping; the cylinder's center stays fixed.",
            "The positive angle follows the figure: the cylinder's top point moves right for a positive angle."
          ],
          "steps": [
            {
              "title": "Write the coupling spring's change in length",
              "content": "The spring end on the cylinder moves $R\\theta$ to the right. The end on the mass moves $x$. The coupling spring's extension is therefore\n\n$$e=x-R\\theta.$$\n\nOn the mass, the coupling spring exerts force $-2ke$ and the wall spring exerts $-kx$. On the cylinder, the coupling spring exerts moment $+2keR$; the torsional spring exerts $-k_T\\theta$.",
              "hint": "The coupling spring responds to the relative motion of its two ends.",
              "rationale": {
                "whyThisMethod": "The coupling spring responds to the relative motion of its two ends.",
                "commonPitfall": "Using only x for the coupling spring's deformation removes the coupling."
              },
              "checkpoint": {
                "prompt": "If x=Rθ, what happens to the coupling spring?",
                "options": [
                  {
                    "label": "The spring's length does not change.",
                    "feedback": "That's right. Both ends of the spring move equally in the same direction.",
                    "id": "a"
                  },
                  {
                    "label": "The spring stretches by x.",
                    "feedback": "Both ends of the spring move equally in the same direction.",
                    "id": "b"
                  }
                ]
              },
              "formulaSources": [
                {
                  "label": "Midterm 2 Problems, 2023",
                  "note": "The motion ratio, coordinate directions, and torsional-stiffness relation come from the figure and data in Problem 2."
                },
                {
                  "label": "Module 3: Energy method",
                  "note": "Derived from the translational spring energy and the relation between spring torque and twist angle."
                }
              ],
              "id": "gmd23u2q2-s1"
            },
            {
              "title": "Add inertia and form the matrices",
              "content": "Add the inertia force $-m\\ddot x$ to the mass and the inertia couple $-J_G\\ddot\\theta$ to the cylinder. The D'Alembert balances are:\n\n$$-kx-2k(x-R\\theta)-m\\ddot x=0,$$\n$$2k(x-R\\theta)R-kR^2\\theta-mR^2\\ddot\\theta=0.$$\n\nTherefore,\n\n$$\\boxed{\\begin{bmatrix}m&0\\\\0&mR^2\\end{bmatrix}\\begin{bmatrix}\\ddot x\\\\\\ddot\\theta\\end{bmatrix}+\\begin{bmatrix}3k&-2kR\\\\-2kR&3kR^2\\end{bmatrix}\\begin{bmatrix}x\\\\\\theta\\end{bmatrix}=\\mathbf0}.$$\n\nThe stiffness matrix is symmetric, as expected for conservative springs and consistent coordinates.",
              "hint": "The balance for each body keeps the coupling-force signs consistent.",
              "rationale": {
                "whyThisMethod": "The balance for each body keeps the coupling-force signs consistent."
              },
              "formulaSources": [
                {
                  "label": "Module 1: Introduction",
                  "note": "Force and moment balances for each body."
                },
                {
                  "label": "Module 11: Two degrees of freedom",
                  "note": "Arranging the two equations of motion into mass and stiffness matrices."
                }
              ],
              "id": "gmd23u2q2-s2"
            },
            {
              "title": "Find the frequencies from the determinant",
              "content": "Take $[x,\\theta]^T=[X,\\Theta]^T\\sin\\omega t$. A nonzero solution requires\n\n$$\\det(\\mathbf K-\\omega^2\\mathbf M)=0.$$\n\nAfter factoring out $R^2$:\n\n$$R^2\\big[(3k-m\\omega^2)^2-4k^2\\big]=0.$$\n\nThe two roots give $3k-m\\omega^2=\\pm2k$, so\n\n$$\\boxed{\\omega_{n1}=\\sqrt{\\frac{k}{m}},\\qquad\\omega_{n2}=\\sqrt{\\frac{5k}{m}}}.$$\n\nThe value $R$ drops out of the frequencies because both the inertia and the torsional stiffness contain $R^2$.",
              "hint": "A natural frequency allows a nonzero solution to the amplitude equation.",
              "rationale": {
                "whyThisMethod": "A natural frequency allows a nonzero solution to the amplitude equation."
              },
              "formulaSources": [
                {
                  "label": "Module 11: Two degrees of freedom",
                  "note": "The condition for a nonzero solution $\\det(K-\\omega^2M)=0$ and the solution for the roots $\\omega^2$."
                }
              ],
              "id": "gmd23u2q2-s3"
            },
            {
              "title": "Find the modal ratios and check their physical meaning",
              "content": "The first row gives $(3k-m\\omega^2)X-2kR\\Theta=0$.\n\nFor the first mode, $m\\omega^2=k$:\n\n$$\\boxed{\\frac X\\Theta=R},\\qquad x=R\\theta.$$\n\nThe coupling spring does not change length. For the second mode, $m\\omega^2=5k$:\n\n$$\\boxed{\\frac X\\Theta=-R},\\qquad x=-R\\theta.$$\n\nThe mass and the cylinder's top point move in opposite directions, so the coupling spring stretches more. The second frequency is therefore higher.\n\nThe ratio $X/\\Theta$ has units of length per radian. In coordinates $[x,R\\theta]$, the mode vectors are proportional to $[1,1]$ and $[1,-1]$.",
              "hint": "Substitute each frequency back into the matrix to find the relative motion directions.",
              "rationale": {
                "whyThisMethod": "Substitute each frequency back into the matrix to find the relative motion directions."
              },
              "formulaSources": [
                {
                  "label": "Module 11: Two degrees of freedom",
                  "note": "The modal component ratio from one row of the eigenvalue equation and the meaning of its relative signs."
                },
                {
                  "label": "Midterm 2 Problems, 2023",
                  "note": "Translation and rotation components have different units; the length ratio uses the radius in Problem 2."
                }
              ],
              "id": "gmd23u2q2-s4"
            }
          ],
          "finalAnswer": "$$\\boxed{\\omega_{n1}=\\sqrt{k/m},\\quad (X/\\Theta)_1=R;\\qquad \\omega_{n2}=\\sqrt{5k/m},\\quad (X/\\Theta)_2=-R}$$",
          "takeaway": "A mode describes relative motion. You can choose its vector's magnitude, but the component ratio and units must stay consistent.",
          "simulation": {
            "title": "Sliding mass and supported rotor",
            "caption": "Sample values for exploration; the drawing follows the system layout. FBD arrows show reference directions, not force magnitudes.",
            "params": [
              {
                "label": "Mode",
                "key": "mode"
              }
            ]
          }
        },
        "gmd-2024-uts2-2": {
          "title": "Vertical and rotational motion of a two-mass rod",
          "source": "Midterm 2 2024 · Problem 2",
          "exam": {
            "term": "Midterm 2"
          },
          "statement": "A massless bar has length $3l$. Springs $k$ support both ends. Mass $m$ lies at distance $l$ from the left end, and mass $2m$ at distance $2l$. Coordinate $y$ is positive upward at the left end; the small angle $\\theta$ is positive counterclockwise. Find the matrices, frequencies, and modal ratios using these two coordinates.",
          "given": [
            "Positions along the bar: left spring at 0, mass m at l, mass 2m at 2l, and right spring at 3l.",
            "A rigid, massless bar; both springs have stiffness k."
          ],
          "asked": "(a) The free-body diagram. (b) Matrices $\\mathbf M$ and $\\mathbf K$ for $\\mathbf q=[y,\\theta]^T$. (c) $\\omega_{n1},\\omega_{n2}$. (d) $Y/\\Theta$ for each mode.",
          "assumptions": [
            "Small angles, vertical motion from static equilibrium, and no damping.",
            "Coordinate y is at the left end, not at the center of mass."
          ],
          "steps": [
            {
              "title": "Write each point's displacement",
              "content": "On a rigid bar, a point at distance $s$ from the left end has vertical displacement $y+s\\theta$. Therefore,\n\n$$x_m=y+l\\theta,\\quad x_{2m}=y+2l\\theta,\\quad e_{k1}=y,\\quad e_{k2}=y+3l\\theta.$$\n\nThe free-body diagram contains spring forces $-ky$ on the left and $-k(y+3l\\theta)$ on the right. Add inertia forces $-m(\\ddot y+l\\ddot\\theta)$ and $-2m(\\ddot y+2l\\ddot\\theta)$ at the two mass locations.\n\nWeight and the static spring forces already balance. We write the additional dynamic forces.",
              "hint": "One geometric relation gives each point's displacement, velocity, and acceleration.",
              "rationale": {
                "whyThisMethod": "One geometric relation gives each point's displacement, velocity, and acceleration."
              },
              "formulaSources": [
                {
                  "label": "Midterm 2 2024 paper: photo of page 1",
                  "note": "The coordinate definitions and rigid-body data at the start of Problem 2."
                },
                {
                  "label": "Midterm 2 2024 paper: photo of page 2",
                  "note": "The attachment positions and signed moment arms in the continuation figure for Problem 2."
                },
                {
                  "label": "Module 3: Energy method",
                  "note": "Derived from the small-displacement kinematics of a point on a rigid body."
                }
              ],
              "id": "gmd24u2q2-s1"
            },
            {
              "title": "Form the force and moment balances",
              "content": "The signed vertical force balance is zero:\n\n$$-ky-k(y+3l\\theta)-m(\\ddot y+l\\ddot\\theta)-2m(\\ddot y+2l\\ddot\\theta)=0.$$\n\nThe D'Alembert moment balance about the left end is:\n\n$$-3kl(y+3l\\theta)-ml(\\ddot y+l\\ddot\\theta)-4ml(\\ddot y+2l\\ddot\\theta)=0.$$\n\nTogether they give\n\n$$\\boxed{\\begin{bmatrix}3m&5ml\\\\5ml&9ml^2\\end{bmatrix}\\begin{bmatrix}\\ddot y\\\\\\ddot\\theta\\end{bmatrix}+\\begin{bmatrix}2k&3kl\\\\3kl&9kl^2\\end{bmatrix}\\begin{bmatrix}y\\\\\\theta\\end{bmatrix}=\\mathbf0}.$$\n\nThe mass matrix is not diagonal because the translational coordinate lies at the end, not at the center of mass.",
              "hint": "D'Alembert's method remains valid about a moving reference point when we include all the inertia forces for each mass.",
              "rationale": {
                "whyThisMethod": "D'Alembert's method remains valid about a moving reference point when we include all the inertia forces for each mass."
              },
              "formulaSources": [
                {
                  "label": "Module 1: Introduction",
                  "note": "Force and moment balances for translation and rotation."
                },
                {
                  "label": "Module 11: Two degrees of freedom",
                  "note": "Forming the coupled equations of motion; the cross terms follow from the signed moment arms in the problem's figure."
                }
              ],
              "id": "gmd24u2q2-s2"
            },
            {
              "title": "Simplify the characteristic equation",
              "content": "To give both coordinates units of length, use amplitude $[Y,l\\Theta]$. Define $\\lambda=m\\omega^2/k$. The amplitude equation becomes\n\n$$\\begin{bmatrix}2-3\\lambda&3-5\\lambda\\\\3-5\\lambda&9-9\\lambda\\end{bmatrix}\\begin{bmatrix}Y\\\\l\\Theta\\end{bmatrix}=\\mathbf0.$$\n\nSetting the determinant to zero gives\n\n$$2\\lambda^2-15\\lambda+9=0,\\qquad\\lambda_{1,2}=\\frac{15\\mp3\\sqrt{17}}4.$$\n\nBoth roots are positive: $\\lambda_1=0.657671$ and $\\lambda_2=6.842329$.",
              "hint": "The length scale l removes mixed units when finding the roots.",
              "rationale": {
                "whyThisMethod": "The length scale l removes mixed units when finding the roots."
              },
              "formulaSources": [
                {
                  "label": "Module 11: Two degrees of freedom",
                  "note": "The characteristic equation follows from the dynamic matrix's determinant. Scaling the roots in the solution is an algebraic step."
                }
              ],
              "id": "gmd24u2q2-s3"
            },
            {
              "title": "Calculate the frequencies and modal ratios",
              "content": "The frequencies are\n\n$$\\boxed{\\omega_{n1}=\\sqrt{0.657671\\,\\frac{k}{m}},\\qquad\\omega_{n2}=\\sqrt{6.842329\\,\\frac{k}{m}}}.$$\n\nFrom the first row,\n\n$$\\frac{Y}{l\\Theta}=-\\frac{3-5\\lambda}{2-3\\lambda}.$$\n\nSubstitute each root:\n\n$$\\boxed{\\left(\\frac Y\\Theta\\right)_1=\\frac{9+3\\sqrt{17}}2l=10.684658l},$$\n$$\\boxed{\\left(\\frac Y\\Theta\\right)_2=\\frac{9-3\\sqrt{17}}2l=-1.684658l}.$$\n\nThe ratio $Y/\\Theta$ is not dimensionless; keep the length factor $l$.",
              "hint": "The frequency determines the motion ratio through the same matrix equation.",
              "rationale": {
                "whyThisMethod": "The frequency determines the motion ratio through the same matrix equation."
              },
              "formulaSources": [
                {
                  "label": "Module 11: Two degrees of freedom",
                  "note": "The natural frequencies and modal component ratios from the roots and a row of the dynamic matrix."
                }
              ],
              "id": "gmd24u2q2-s4"
            },
            {
              "title": "Examine the two masses' motion",
              "content": "For the first mode, choose $l\\Theta=1$. The left end has $Y=10.684658$, so the mass motions are proportional to $11.684658$ and $12.684658$. Both masses move in the same direction.\n\nFor the second mode, $Y=-1.684658$. The mass motions are proportional to $-0.684658$ and $0.315342$. The masses move in opposite directions.\n\nThese values show only the relative pattern. You can multiply every component of one mode by the same constant without changing its physical pattern.",
              "hint": "Check the mode at the mass locations, not just at the bar-end coordinates.",
              "rationale": {
                "whyThisMethod": "Check the mode at the mass locations, not just at the bar-end coordinates."
              },
              "formulaSources": [
                {
                  "label": "Module 11: Two degrees of freedom",
                  "note": "The displacement signs and ratios describe the mode shape."
                },
                {
                  "label": "Midterm 2 2024 paper: photo of page 2",
                  "note": "Derived by converting the translation and rotation coordinates into each point's displacement on the bar in Problem 2."
                }
              ],
              "id": "gmd24u2q2-s5"
            }
          ],
          "finalAnswer": "$$\\boxed{\\begin{aligned}\\omega_{n1,2}^2&=\\frac{k}{m}\\frac{15\\mp3\\sqrt{17}}4,\\\\(Y/\\Theta)_{1,2}&=\\frac{9\\pm3\\sqrt{17}}2\\,l.\\end{aligned}}$$",
          "takeaway": "A coordinate away from the center of mass creates cross terms in the mass matrix. Those terms have physical meaning.",
          "simulation": {
            "title": "Massless bar with two masses",
            "caption": "Sample values for exploration; the drawing follows the system layout. FBD arrows show reference directions, not force magnitudes.",
            "params": [
              {
                "label": "Mode",
                "key": "mode"
              }
            ]
          }
        },
        "gmd-2024-uas-3": {
          "title": "Two-mass approximation of axial rod vibration",
          "source": "2024/2025 Final Exam · Problem 3",
          "exam": {
            "term": "Final exam"
          },
          "statement": "A rod with $m=4$ kg, $E=207$ GPa, $A=10\\,\\text{mm}^2$, and $L=1$ m undergoes **axial** vibration. The source model has moving masses $m/2$ and $m/4$: a fixed wall, spring $k$, mass $m/2$, spring $k$, then mass $m/4$. Each segment has stiffness $k=2EA/L$. Find the matrices, two natural frequencies, and modes.",
          "given": [
            "$m_1=m/2=2\\,\\text{kg},\\ m_2=m/4=1\\,\\text{kg}$.",
            "$E=207\\times10^9\\,\\text{Pa},\\ A=10\\times10^{-6}\\,\\text{m}^2,\\ L=1\\,\\text{m}$."
          ],
          "asked": "(a) A free-body diagram for each mass. (b) The motion matrices. (c) Two natural frequencies. (d) The mode vectors.",
          "assumptions": [
            "Linear, undamped axial vibration; not beam bending.",
            "Use the mass distribution specified by the source. Mass m/4 at the wall node does not move."
          ],
          "sourceNotes": [
            "The archive sits in the 2024 folder for academic year 2024/2025; the paper is dated 14 January 2025.",
            "Photos cover pages 1, 2, and 3 of a paper labeled as four pages. All three questions, totaling 100%, are readable; page 4 is unavailable."
          ],
          "steps": [
            {
              "title": "Check the area and stiffness units",
              "content": "The cross-sectional area uses squared units:\n\n$$10\\,\\text{mm}^2=10\\times10^{-6}\\,\\text{m}^2.$$\n\nEach segment has length $L/2$, so\n\n$$\\boxed{k=\\frac{EA}{L/2}=\\frac{2(207\\times10^9)(10\\times10^{-6})}{1}=4.14\\times10^6\\,\\text{N/m}}.$$\n\nThe source divides the mass into $m/4$ at the wall, $m/2$ at the middle, and $m/4$ at the free end. Only the last two nodes move.",
              "hint": "Use the source's mass model and each segment's axial change in length.",
              "rationale": {
                "whyThisMethod": "Use the source's mass model and each segment's axial change in length.",
                "commonPitfall": "The bending formula using EI does not apply because the problem asks for axial motion."
              },
              "formulaSources": [
                {
                  "label": "Final exam for the 2024 academic year - photo of page 3",
                  "note": "Problem 3 directly gives the stiffness relation $k=2EA/L$. The solution converts the units and substitutes the numerical values."
                }
              ],
              "id": "gmd24uasq3-s1"
            },
            {
              "title": "Draw the forces on each mass",
              "content": "Take $x_1$ and $x_2$ as positive to the right. The first spring changes length by $x_1$; the second by $x_2-x_1$.\n\nOn the first mass, the total spring force is $-kx_1+k(x_2-x_1)$. On the second mass, the coupling force is $-k(x_2-x_1)$.\n\nIncluding the inertia forces, the balances become\n\n$$-kx_1+k(x_2-x_1)-\\frac m2\\ddot x_1=0,$$\n$$-k(x_2-x_1)-\\frac m4\\ddot x_2=0.$$\n\nThe coupling-spring forces on the two bodies are equal and opposite.",
              "hint": "Write the changes in length first to keep the force signs between the masses consistent.",
              "rationale": {
                "whyThisMethod": "Write the changes in length first to keep the force signs between the masses consistent."
              },
              "formulaSources": [
                {
                  "label": "Module 11: Two degrees of freedom",
                  "note": "Each mass's force balance uses the coupling spring's relative deformation; the forces on the two masses have opposite signs."
                }
              ],
              "id": "gmd24uasq3-s2"
            },
            {
              "title": "Form the matrices and find the roots",
              "content": "The motion matrices are:\n\n$$\\boxed{\\begin{bmatrix}m/2&0\\\\0&m/4\\end{bmatrix}\\ddot{\\mathbf x}+k\\begin{bmatrix}2&-1\\\\-1&1\\end{bmatrix}\\mathbf x=\\mathbf0}.$$\n\nThe determinant $\\det(\\mathbf K-\\omega^2\\mathbf M)=0$ gives\n\n$$k^2-km\\omega^2+\\frac{m^2\\omega^4}{8}=0.$$\n\nWith $\\lambda=m\\omega^2/k$, we obtain $\\lambda^2-8\\lambda+8=0$, so\n\n$$\\boxed{\\omega_{n1,2}^2=\\frac{k}{m}(4\\mp2\\sqrt2)}.$$\n\nBoth frequencies are positive because the wall end restrains rigid-body motion.",
              "hint": "The characteristic equation selects frequencies that allow both masses to move together in one mode.",
              "rationale": {
                "whyThisMethod": "The characteristic equation selects frequencies that allow both masses to move together in one mode."
              },
              "formulaSources": [
                {
                  "label": "Module 11: Two degrees of freedom",
                  "note": "The mass matrix, stiffness matrix, and characteristic equation."
                },
                {
                  "label": "Final exam for the 2024 academic year - photo of page 3",
                  "note": "The masses and element arrangement in Problem 3 determine the calculated matrix entries."
                }
              ],
              "id": "gmd24uasq3-s3"
            },
            {
              "title": "Calculate the values and mode shapes",
              "content": "Substitute $k=4.14\\times10^6$ N/m and $m=4$ kg:\n\n$$\\boxed{\\omega_{n1}=1101.171\\,\\text{rad/s},\\qquad\\omega_{n2}=2658.462\\,\\text{rad/s}}.$$\n\nIn hertz, $f_{n1}=175.257$ Hz and $f_{n2}=423.107$ Hz.\n\nThe first row of the amplitude matrix gives\n\n$$\\frac{X_2}{X_1}=2-\\frac{m\\omega^2}{2k}.$$\n\nTherefore,\n\n$$\\boxed{\\boldsymbol\\phi_1\\propto\\begin{bmatrix}1\\\\\\sqrt2\\end{bmatrix},\\qquad\\boldsymbol\\phi_2\\propto\\begin{bmatrix}1\\\\-\\sqrt2\\end{bmatrix}}.$$\n\nThe first mode has motion in the same direction; the second has motion in opposite directions. These results come from the two-mass approximation, not the exact continuous-rod solution.",
              "hint": "The modal ratio describes relative motion, while the frequency gives its repetition rate.",
              "rationale": {
                "whyThisMethod": "The modal ratio describes relative motion, while the frequency gives its repetition rate."
              },
              "formulaSources": [
                {
                  "label": "Module 11: Two degrees of freedom",
                  "note": "The natural frequencies and modal ratios from the eigenvalue equation."
                },
                {
                  "label": "Module 2: Free vibration",
                  "note": "Converting angular frequency to frequency in hertz."
                }
              ],
              "id": "gmd24uasq3-s4"
            }
          ],
          "finalAnswer": "$$\\boxed{\\begin{aligned}f_{n1}&=175.257\\,\\text{Hz},&\\boldsymbol\\phi_1&\\propto[1,\\sqrt2]^T,\\\\f_{n2}&=423.107\\,\\text{Hz},&\\boldsymbol\\phi_2&\\propto[1,-\\sqrt2]^T.\\end{aligned}}$$",
          "takeaway": "The continuous model and the lumped-mass model differ. Solve the given model before judging its accuracy.",
          "simulation": {
            "title": "Two masses on an axial rod",
            "caption": "FBD arrows show reference directions. The graph and motion use the same time; motion is magnified only for display.",
            "params": [
              {
                "label": "Mode",
                "key": "mode"
              }
            ]
          }
        },
        "2025-uts2-q2": {
          "title": "Rolling cylinder and suspended mass",
          "source": "Midterm 2 2025 · Problem 2 · 20%",
          "exam": {
            "term": "Midterm 2"
          },
          "statement": "A solid cylinder of mass $m_1$ and radius $R$ rolls without slipping on an incline $30^\\circ$. Spring $k_1$ connects to the cylinder's center on the downhill side. Spring $k_2$ connects to the cylinder's upper outer edge, then to a hanging mass $m_2$ through a cable and fixed pulley.\n\nChoose $x_1$ as positive uphill and $x_2$ as positive downward. **(a)** Draw a free-body diagram for each body. **(b)** Derive the equations of motion in matrix form.",
          "given": [
            "$J_G=\\tfrac12m_1R^2$; a solid cylinder, with no slipping.",
            "$k_1$ acts through the center; $k_2$ acts along the upper tangent.",
            "$x_1$ points uphill; $x_2$ points downward. The incline angle is $30^\\circ$."
          ],
          "asked": "The mass matrix $\\mathbf M$ and stiffness matrix $\\mathbf K$ for $\\mathbf M\\ddot{\\mathbf x}+\\mathbf K\\mathbf x=0$.",
          "assumptions": [
            "Measure the coordinates from static equilibrium; the springs and cable stay taut.",
            "The cable does not slip against the cylinder's surface. Treat the pulley and cable as massless and frictionless.",
            "Small displacements; the spring forces stay parallel to the incline.",
            "Static friction is sufficient to maintain rolling; it dissipates no energy at an ideal contact."
          ],
          "sourceNotes": [
            "The factor 2 comes from the upper tangential attachment in the figure. An attachment at the cylinder's center would give a different stiffness matrix."
          ],
          "simulation": {
            "title": "Inclined rolling cylinder and hanging mass",
            "caption": "Sample values for exploration; the drawing follows the system layout. FBD arrows show reference directions, not force magnitudes.",
            "params": [
              {
                "label": "Mode",
                "key": "mode"
              }
            ]
          },
          "steps": [
            {
              "title": "Find the tangency point's displacement",
              "content": "When the cylinder's center advances $x_1$, rolling without slipping gives $R\\psi=x_1$. Both center translation and rotation move the upper tangency point. Their contributions point in the same direction:\n\n$$u_{\\mathrm{top}}=x_1+R\\psi=2x_1.$$\n\nA mass descending by $x_2$ pulls the upper cable end through $x_2$. The two springs therefore change length by:\n\n$$\\Delta\\ell_1=x_1,\\qquad \\Delta\\ell_2=x_2-2x_1.$$\n\nThe difference sign follows from the relative motion of the spring's two ends.",
              "rationale": {
                "whyThisMethod": "The second spring follows the cable at the upper tangency point, not the cylinder's center. Adding translation and rotation there gives the correct spring deformation.",
                "commonPitfall": "The bottom point, momentarily at rest relative to the floor, is different from the upper tangency point."
              },
              "checkpoint": {
                "prompt": "The cylinder's center advances x1. How far does the cable move at the upper tangency point?",
                "options": [
                  {
                    "label": "$2x_1$.",
                    "feedback": "The center translation and the rotational motion at the top are equal and point in the same direction.",
                    "id": "2025-uts2-q2-top-a"
                  },
                  {
                    "label": "$x_1$.",
                    "feedback": "This value applies at the center, not at the upper tangency point.",
                    "id": "2025-uts2-q2-top-1"
                  },
                  {
                    "label": "$0$.",
                    "feedback": "Zero velocity applies at the lower contact point relative to the floor.",
                    "id": "2025-uts2-q2-top-2"
                  }
                ]
              },
              "formulaSources": [
                {
                  "label": "Midterm 2 Problems, 2025",
                  "note": "The coupling spring is tangent to the cylinder's top in the figure for Problem 2."
                },
                {
                  "label": "Module 5: Viscous damping",
                  "note": "Derived from the rolling constraint: center translation adds to the top point's motion due to rotation."
                }
              ],
              "id": "2025-uts2-q2-s1"
            },
            {
              "title": "Write a free-body diagram for each body",
              "content": "On the cylinder, show weight $m_1g$, normal force $N$, static friction $f$, the central spring force, and the upper spring tension $T$. Add inertia force $-m_1\\ddot x_1$ at the center and inertia couple $-J_G\\ddot\\psi$.\n\nFor the dynamic part, take $f$ as positive uphill and $\\psi$ as positive in the uphill rolling direction. The balances are:\n\n$$-k_1x_1+T+f-m_1\\ddot x_1=0,\\qquad TR-fR-J_G\\ddot\\psi=0.$$\n\nOn the hanging mass, the static tension already balances weight. Its dynamic balance is $-T-m_2\\ddot x_2=0$, with $T=k_2(x_2-2x_1)$.",
              "rationale": {
                "whyThisMethod": "The cylinder's two balances retain both translation and rotation, then eliminate the unknown friction force.",
                "commonPitfall": "No slipping does not mean zero friction."
              },
              "formulaSources": [
                {
                  "label": "Module 1: Introduction",
                  "note": "Force and moment balances for each body with consistent positive directions."
                },
                {
                  "label": "Midterm 2 Problems, 2025",
                  "note": "The spring-force locations, rolling contact, and coordinate directions come from Problem 2."
                }
              ],
              "id": "2025-uts2-q2-s2"
            },
            {
              "title": "Eliminate the contact force",
              "content": "From the rotational balance and $\\ddot\\psi=\\ddot x_1/R$, we obtain $f=T-(J_G/R^2)\\ddot x_1$. Substitute into the translational balance:\n\n$$\\left(m_1+\\frac{J_G}{R^2}\\right)\\ddot x_1+k_1x_1-2T=0.$$\n\nBecause $J_G=m_1R^2/2$, the cylinder's equivalent mass is $3m_1/2$. Substituting $T$ gives:\n\n$$\\frac32m_1\\ddot x_1+(k_1+4k_2)x_1-2k_2x_2=0.$$\n\nFor the hanging mass: $m_2\\ddot x_2-2k_2x_1+k_2x_2=0$.",
              "rationale": {
                "whyThisMethod": "Friction is an unknown contact force, but the cylinder's two balances let us eliminate it. The equivalent inertia retains the effect of rotation after the contact force drops out.",
                "whyNotAlternative": "Setting friction to zero to simplify the calculation removes the force needed to maintain rolling without slipping."
              },
              "formulaSources": [
                {
                  "label": "Module 5: Viscous damping",
                  "note": "Derived by combining translation, rotation, and the rolling constraint to eliminate the contact force."
                },
                {
                  "label": "Midterm 2 Problems, 2025",
                  "note": "The solid-cylinder inertia given in Problem 2 gives an equivalent mass of 3/2 times the cylinder's mass."
                }
              ],
              "id": "2025-uts2-q2-s3"
            },
            {
              "title": "Arrange both equations in matrix form",
              "content": "The coordinate order is $\\mathbf x=[x_1\\;x_2]^T$. The acceleration coefficients form the mass matrix; the displacement coefficients form the stiffness matrix.\n\n$$\\begin{bmatrix}\\frac32m_1&0\\\\0&m_2\\end{bmatrix}\\begin{bmatrix}\\ddot x_1\\\\\\ddot x_2\\end{bmatrix}+\\begin{bmatrix}k_1+4k_2&-2k_2\\\\-2k_2&k_2\\end{bmatrix}\\begin{bmatrix}x_1\\\\x_2\\end{bmatrix}=\\begin{bmatrix}0\\\\0\\end{bmatrix}.$$\n\nThe incline angle affects the static deformation and required friction. In this linear model, constant gravity terms drop out when we measure coordinates from static equilibrium.",
              "rationale": {
                "whyThisMethod": "The matrices collect the two equations without changing their meaning.",
                "commonPitfall": "Adding weight again to the displacement equations counts static equilibrium twice."
              },
              "formulaSources": [
                {
                  "label": "Module 11: Two degrees of freedom",
                  "note": "The matrix form of the equations of motion for two coordinates."
                },
                {
                  "label": "Midterm 2 Problems, 2025",
                  "note": "The cross terms and factor of four follow from spring deformation in the upper-tangent geometry of Problem 2."
                }
              ],
              "id": "2025-uts2-q2-s4"
            },
            {
              "title": "Check using energy and symmetry",
              "content": "Check independently:\n\n$$T_{\\mathrm{kin}}=\\frac12\\left(\\frac32m_1\\right)\\dot x_1^2+\\frac12m_2\\dot x_2^2,\\qquad V=\\frac12k_1x_1^2+\\frac12k_2(x_2-2x_1)^2.$$\n\nDifferentiating $V$ gives the same coefficients $4k_2$ and $-2k_2$. Matrix $\\mathbf K$ is symmetric, and $\\det\\mathbf K=k_1k_2>0$ if both spring stiffnesses are positive. This check helps catch a missing factor of two.",
              "rationale": {
                "whyThisMethod": "Spring energy uses the same changes in length without requiring the contact forces. Its derivatives independently check factors of two and four and the equality of the cross coefficients."
              },
              "formulaSources": [
                {
                  "label": "Module 3: Energy method",
                  "note": "An independent check using translational and rotational kinetic energy and spring deformation energy."
                },
                {
                  "label": "Module 11: Two degrees of freedom",
                  "note": "We check stiffness-matrix symmetry for the two-coordinate model; the energy derivation gives the specific coefficients."
                }
              ],
              "id": "2025-uts2-q2-s5"
            }
          ],
          "finalAnswer": "$$\\boxed{\\mathbf M=\\begin{bmatrix}3m_1/2&0\\\\0&m_2\\end{bmatrix},\\qquad\\mathbf K=\\begin{bmatrix}k_1+4k_2&-2k_2\\\\-2k_2&k_2\\end{bmatrix}.}$$\n\nUse $\\mathbf M\\ddot{\\mathbf x}+\\mathbf K\\mathbf x=0$ for displacement from equilibrium.",
          "takeaway": "Center displacement differs from tangency-point displacement. Find the motion relation before writing the spring forces."
        },
        "2025-uts2-q3": {
          "title": "Two free disks connected by a torsional shaft",
          "source": "Midterm 2 2025 · Problem 3 · 20%",
          "exam": {
            "term": "Midterm 2"
          },
          "statement": "Two disks have inertias $J_1=1$ and $J_2=2\\,\\mathrm{kg\\,m^2}$. A shaft of length $L=0.8\\,\\mathrm m$ connects them with torsional stiffness $k_T=4\\,\\mathrm{N\\,m/rad}$. The shaft supports allow both disks to rotate.\n\n$$\\begin{bmatrix}1&0\\\\0&2\\end{bmatrix}\\ddot{\\boldsymbol\\theta}+\\begin{bmatrix}4&-4\\\\-4&4\\end{bmatrix}\\boldsymbol\\theta=\\mathbf0.$$\n\n**(a)** Find both natural frequencies and the modal ratio $\\theta_1/\\theta_2$. **(b)** Find each mode's node location.",
          "given": [
            "$J_1=1$, $J_2=2\\,\\mathrm{kg\\,m^2}$; $k_T=4\\,\\mathrm{N\\,m/rad}$; $L=0.8\\,\\mathrm m$.",
            "No torsional spring connects either disk to ground."
          ],
          "asked": "$\\omega_{n1}$, $\\omega_{n2}$, each mode's angular ratio, and the node positions along the shaft.",
          "assumptions": [
            "A uniform, linearly elastic shaft with negligible shaft inertia.",
            "Both angles share the same positive direction. The supports do not restrain shaft rotation.",
            "Assume the angle varies linearly along the shaft when finding nodes."
          ],
          "simulation": {
            "title": "Two disks on a torsional shaft",
            "caption": "FBD arrows show reference directions. The graph and motion use the same time; motion is magnified only for display.",
            "params": [
              {
                "label": "Mode",
                "key": "mode"
              }
            ]
          },
          "steps": [
            {
              "title": "Identify motion that does not twist the shaft",
              "content": "The shaft torque depends on the angle difference $\\theta_1-\\theta_2$. If both disks rotate through the same angle, the shaft has no twist and exerts no restoring moment.\n\nThe D'Alembert free-body diagrams for the two disks give:\n\n$$-k_T(\\theta_1-\\theta_2)-J_1\\ddot\\theta_1=0,\\qquad k_T(\\theta_1-\\theta_2)-J_2\\ddot\\theta_2=0.$$\n\nBecause no stiffness opposes their shared rotation, we expect one zero natural frequency.",
              "rationale": {
                "whyThisMethod": "A physical check helps predict the result before calculating the determinant.",
                "commonPitfall": "A shaft-support bearing is different from a clamped shaft end."
              },
              "formulaSources": [
                {
                  "label": "Midterm 2 Problems, 2025",
                  "note": "Problem 3 directly provides the mass and stiffness matrices."
                },
                {
                  "label": "Module 3: Energy method",
                  "note": "The torque-twist relation helps interpret the restoring action between the two rotors."
                }
              ],
              "id": "2025-uts2-q3-s1"
            },
            {
              "title": "Find the roots of the characteristic equation",
              "content": "For an oscillating mode, take $\\boldsymbol\\theta=\\boldsymbol\\Phi\\cos\\omega t$ and define $\\lambda=\\omega^2$. A nonzero solution requires:\n\n$$\\det(\\mathbf K-\\lambda\\mathbf M)=(4-\\lambda)(4-2\\lambda)-16=2\\lambda(\\lambda-6)=0.$$\n\nTherefore, $\\lambda_1=0$ and $\\lambda_2=6\\,\\mathrm{s^{-2}}$. The frequencies are:\n\n$$\\omega_{n1}=0,\\qquad\\omega_{n2}=\\sqrt6=2.44949\\,\\mathrm{rad/s},\\qquad f_{n2}=0.389848\\,\\mathrm{Hz}.$$\n\nThe zero mode does not oscillate with a finite period. Its modal coordinate can be constant or describe uniform rotation.",
              "rationale": {
                "whyThisMethod": "A zero determinant allows nonzero amplitudes for both disks without an external force. Solving in frequency squared retains both shared rotation and elastic torsion modes.",
                "commonPitfall": "Dividing by the eigenvalue before recording the zero root removes the rigid-body rotation mode."
              },
              "hint": "Don't divide the characteristic equation by λ before recording the root λ=0.",
              "formulaSources": [
                {
                  "label": "Module 11: Two degrees of freedom",
                  "note": "The zero-determinant condition gives the natural frequencies, including the zero root."
                },
                {
                  "label": "Midterm 2 Problems, 2025",
                  "note": "The determinant's numerical values come from the matrices in Problem 3."
                }
              ],
              "id": "2025-uts2-q3-s2"
            },
            {
              "title": "Find the ratio of the two angles",
              "content": "For $\\lambda_1=0$, the first row gives $4\\Phi_1-4\\Phi_2=0$, so $\\Phi_1/\\Phi_2=1$.\n\nFor $\\lambda_2=6$, the first row becomes $-2\\Phi_1-4\\Phi_2=0$, so:\n\n$$\\frac{\\Phi_1}{\\Phi_2}=-2.$$\n\nWe can choose mode vectors $[1\\;1]^T$ and $[-2\\;1]^T$. The minus sign indicates opposite rotations. The disk with less inertia has twice the amplitude.",
              "rationale": {
                "whyThisMethod": "Each eigenvalue gives a different angular relation through the mode equation. Substituting each one pairs its frequency with the correct relative rotation directions and amplitudes.",
                "commonPitfall": "The angular ratio describes the motion pattern at one frequency, not a ratio of the two disks' frequencies."
              },
              "checkpoint": {
                "prompt": "What does the ratio θ1/θ2 = −2 mean?",
                "options": [
                  {
                    "label": "Opposite directions, with disk 1's amplitude twice disk 2's.",
                    "feedback": "The sign gives the phase relation; the ratio's magnitude gives the relative amplitudes.",
                    "id": "2025-uts2-q3-mode-a"
                  },
                  {
                    "label": "The two frequencies differ by a factor of 2.",
                    "feedback": "Within one mode, all coordinates have the same frequency.",
                    "id": "2025-uts2-q3-mode-1"
                  },
                  {
                    "label": "Disk 1's angle is always −2 rad.",
                    "feedback": "A mode sets only a ratio, not an absolute amplitude.",
                    "id": "2025-uts2-q3-mode-2"
                  }
                ]
              },
              "formulaSources": [
                {
                  "label": "Module 11: Two degrees of freedom",
                  "note": "The component ratio at each root determines the mode vector; you can choose its scale."
                }
              ],
              "id": "2025-uts2-q3-s3"
            },
            {
              "title": "Find the elastic mode's node",
              "content": "Take $s$ as the distance from disk 1. The angle varies linearly along the uniform shaft:\n\n$$\\Phi(s)=\\Phi_1+(\\Phi_2-\\Phi_1)\\frac{s}{L}.$$\n\nWith $[\\Phi_1,\\Phi_2]=[-2,1]$, the node satisfies $-2+3s/L=0$. Therefore:\n\n$$s=\\frac{2L}{3}=0.533333\\,\\mathrm m\\quad\\text{from disk 1}.$$\n\nThe distance from disk 2 is $L/3=0.266667\\,\\mathrm m$. The node lies closer to the disk with the smaller amplitude.",
              "rationale": {
                "whyThisMethod": "A shaft with negligible inertia and uniform stiffness has a linear angle variation.",
                "commonPitfall": "The midpoint is a node only when the end amplitudes are equal and opposite."
              },
              "formulaSources": [
                {
                  "label": "Module 11: Two degrees of freedom",
                  "note": "A node is a point with zero amplitude in a mode."
                },
                {
                  "label": "Midterm 2 Problems, 2025",
                  "note": "Derived by interpolating the angle along a uniform, massless shaft, using the 0.8 m length in Problem 3. The interpolation formula is not a direct quote from the module."
                }
              ],
              "id": "2025-uts2-q3-s4"
            },
            {
              "title": "Interpret nodes in the zero mode",
              "content": "In mode $[1,1]^T$, every cross section has the same angle. No particular point along the shaft has zero angular amplitude, so **there is no modal node**.\n\nIf we set the whole mode's amplitude to zero, the entire system stays still. That trivial state does not define a node location within a mode shape. Another check: for the elastic mode, $J_1\\Phi_1+J_2\\Phi_2=1(-2)+2(1)=0$, consistent with zero total angular momentum.",
              "rationale": {
                "whyThisMethod": "A node must come from a motion pattern with nonzero amplitude. In shared rotation, all cross sections have the same angle, so no particular location stays at zero angle.",
                "commonPitfall": "An entirely stationary system does not define a node in the mode shape under discussion."
              },
              "formulaSources": [
                {
                  "label": "Module 11: Two degrees of freedom",
                  "note": "Applying the meaning of relative modal signs to the two rotors."
                },
                {
                  "label": "Midterm 2 Problems, 2025",
                  "note": "Shared rotation, the absence of a node in the zero mode, and the angular-momentum check follow from the matrices in Problem 3."
                }
              ],
              "id": "2025-uts2-q3-s5"
            }
          ],
          "finalAnswer": "$$\\boxed{\\begin{aligned}\\omega_{n1}&=0, & (\\theta_1/\\theta_2)_1&=1,\\\\\\omega_{n2}&=2.44949\\,\\mathrm{rad/s}, &(\\theta_1/\\theta_2)_2&=-2,\\\\s_{\\mathrm{node},2}&=0.533333\\,\\mathrm m\\ \\text{from disk 1}.\\end{aligned}}$$\n\nThe first mode is rigid-body rotation and has no modal node.",
          "takeaway": "A zero frequency can be physically correct when no stiffness opposes shared motion."
        },
        "2025-uas-q3": {
          "title": "Rolling cylinder with a suspended rod",
          "source": "Final exam 2025 · Problem 3 · 50%",
          "exam": {
            "term": "Final exam"
          },
          "statement": "A solid cylinder of mass $m_1=10\\,\\mathrm{kg}$ and radius $R=0.1\\,\\mathrm m$ rolls without slipping on the floor. A uniform bar of mass $m_2=5\\,\\mathrm{kg}$ and length $L=0.5\\,\\mathrm m$ hangs from a pin at the cylinder's center. The cylinder can move horizontally while the bar swings independently.\n\nUse $x$ as positive to the right and $\\theta$ as positive when the bar tilts left from the downward vertical, as shown. Assume $|\\theta|<0.1\\,\\mathrm{rad}$.\n\n**(a)** Draw a free-body diagram for each body. **(b)** Derive the matrix equations. **(c)** Find the natural frequencies in Hz. **(d)** Find the modal ratio $x/\\theta$. **(e)** Find the nodes in each mode.",
          "given": [
            "$m_1=10\\,\\mathrm{kg}$, $R=0.1\\,\\mathrm m$, $J_1=\\tfrac12m_1R^2$.",
            "$m_2=5\\,\\mathrm{kg}$, $L=0.5\\,\\mathrm m$, $J_{G,2}=m_2L^2/12$.",
            "Take $g=9.81\\,\\mathrm{m/s^2}$ because the problem does not specify its value."
          ],
          "asked": "The mass and stiffness matrices, two frequencies, ratio $x/\\theta$, and node locations on the cylinder and bar.",
          "assumptions": [
            "The pin connects the bar to the cylinder's center and allows each body to rotate independently.",
            "The cylinder rolls without slipping; static friction is sufficient and dissipates no energy.",
            "A uniform, rigid bar. Small angles; no horizontal spring or damping.",
            "Calculate nodes from material-point displacements in the linear model. The result neglects second-order and higher motion for both the cylinder and the bar."
          ],
          "sourceNotes": [
            "The solution follows the figure's θ direction: the bar tilts left. Choosing θ to the right reverses both cross terms and the sign of x/θ. The frequencies and physical node locations stay the same.",
            "The problem does not state g. The numerical result uses g=9.81 m/s²."
          ],
          "simulation": {
            "title": "Rolling cylinder and hanging bar",
            "caption": "FBD arrows show reference directions. The graph and motion use the same time; motion is magnified only for display.",
            "params": [
              {
                "label": "Mode",
                "key": "mode"
              }
            ]
          },
          "steps": [
            {
              "title": "Define the bar's center-of-mass motion",
              "content": "Take $a=L/2$. When the bar tilts left, its center of mass has horizontal position:\n\n$$x_G=x-a\\sin\\theta\\approx x-a\\theta,\\qquad\\dot x_G\\approx\\dot x-a\\dot\\theta.$$\n\nThe center of mass's vertical motion is second order in the linear kinetic-energy approximation. The cylinder has angular velocity $\\dot\\psi=\\dot x/R$.\n\nBecause the suspension point moves, we cannot treat the bar as a pendulum with a fixed pin. Both $x$ and $\\theta$ affect its center-of-mass velocity.",
              "rationale": {
                "whyThisMethod": "The bar's center-of-mass velocity comes from both pin motion and bar swing. Writing its position first keeps both signs consistent before calculating energy or inertia forces.",
                "whyNotAlternative": "A fixed-pin pendulum model neglects cylinder motion, which is one of the independent coordinates."
              },
              "checkpoint": {
                "prompt": "The bar tilts left when θ is positive. What is its center of mass's horizontal position?",
                "options": [
                  {
                    "label": "$x_G\\approx x-(L/2)\\theta$.",
                    "feedback": "Rightward cylinder motion and leftward bar displacement contribute with different signs.",
                    "id": "2025-uas-q3-cross-a"
                  },
                  {
                    "label": "$x_G=(L/2)\\theta$.",
                    "feedback": "This expression neglects pin motion and the angle's direction.",
                    "id": "2025-uas-q3-cross-1"
                  },
                  {
                    "label": "$x_G=x+(L/2)\\theta$.",
                    "feedback": "The plus sign applies when we choose a rightward angle.",
                    "id": "2025-uas-q3-cross-2"
                  }
                ]
              },
              "formulaSources": [
                {
                  "label": "2025 Final Exam",
                  "note": "The x direction, angle direction, bar center-of-mass location, and rolling contact in Problem 3."
                },
                {
                  "label": "Module 5: Viscous damping",
                  "note": "The rolling-without-slipping constraint."
                },
                {
                  "label": "Module 3: Energy method",
                  "note": "Derived from small-angle rigid-body kinematics; the center-of-mass motion sign follows the problem's angle direction."
                }
              ],
              "id": "2025-uas-q3-s1"
            },
            {
              "title": "Draw the forces and inertia terms for each body",
              "content": "On the cylinder, draw weight, normal force, contact friction, and the pin force from the bar. Add inertia force $-m_1\\ddot x$ and inertia couple $-J_1\\ddot\\psi$. On the bar, draw the opposite pin force, weight $m_2g$, inertia force $-m_2\\mathbf a_G$, and couple $-J_{G,2}\\ddot\\theta$.\n\nFor the cylinder, combining translation and rotation gives an effective mass in direction $x$ of $m_1+J_1/R^2=3m_1/2$. For the bar, the center of mass has horizontal acceleration $\\ddot x_G=\\ddot x-a\\ddot\\theta$.\n\nAfter eliminating the pin forces, the D'Alembert force and moment balances in the independent coordinates are:\n\n$$-A\\ddot x+B\\ddot\\theta=0,\\qquad B\\ddot x-C\\ddot\\theta-D\\theta=0,$$\n\nwith $A=3m_1/2+m_2$, $B=m_2L/2$, $C=m_2L^2/3$, and $D=m_2gL/2$.",
              "rationale": {
                "whyThisMethod": "The pin forces cancel when we combine both bodies, but the acceleration cross terms retain the effect of pin motion.",
                "commonPitfall": "Taking moments of the bar about the moving pin without its acceleration term removes the coupling."
              },
              "formulaSources": [
                {
                  "label": "Module 1: Introduction",
                  "note": "Force and moment balances for each body, with opposite joint forces."
                },
                {
                  "label": "Module 2: Free vibration",
                  "note": "The bar's moment balance about the support point; here the bar's motion balance includes the support-point acceleration."
                }
              ],
              "id": "2025-uas-q3-s2"
            },
            {
              "title": "Check the mass matrix using energy",
              "content": "The cylinder's kinetic energy is $\\tfrac12(m_1+J_1/R^2)\\dot x^2$. The bar's energy includes center-of-mass translation and rotation about its center of mass:\n\n$$\\begin{aligned}T&=\\frac12\\left(\\frac32m_1\\right)\\dot x^2+\\frac12m_2\\left(\\dot x-\\frac L2\\dot\\theta\\right)^2+\\frac12\\frac{m_2L^2}{12}\\dot\\theta^2\\\\&=\\frac12A\\dot x^2-B\\dot x\\dot\\theta+\\frac12C\\dot\\theta^2.\\end{aligned}$$\n\nThe bar's gravitational potential energy is:\n\n$$V=m_2g\\frac L2(1-\\cos\\theta)\\approx\\frac12D\\theta^2.$$\n\nNo restoring energy depends on $x$. We can therefore already predict one translational mode with zero frequency.",
              "rationale": {
                "whyThisMethod": "Squaring the center-of-mass velocity creates a cross term linking cylinder and bar motion. The energy expression checks the force balances without recalculating pin reactions."
              },
              "hint": "Expand the squared center-of-mass velocity. Keep the cross term.",
              "formulaSources": [
                {
                  "label": "Module 3: Energy method",
                  "note": "Derived by adding translational, rotational, spring, and gravitational energy; squaring the center-of-mass velocity produces the cross term."
                },
                {
                  "label": "2025 Final Exam",
                  "note": "The center-of-mass distance and cylinder and bar parameters follow Problem 3."
                }
              ],
              "id": "2025-uas-q3-s3"
            },
            {
              "title": "Write the symbolic and numerical matrix equations",
              "content": "Lagrange's equations or the D'Alembert balances give:\n\n$$\\begin{bmatrix}A&-B\\\\-B&C\\end{bmatrix}\\begin{bmatrix}\\ddot x\\\\\\ddot\\theta\\end{bmatrix}+\\begin{bmatrix}0&0\\\\0&D\\end{bmatrix}\\begin{bmatrix}x\\\\\\theta\\end{bmatrix}=\\mathbf0.$$\n\nUsing the problem's values:\n\n$$\\begin{bmatrix}20&-1.25\\\\-1.25&0.4166667\\end{bmatrix}\\begin{bmatrix}\\ddot x\\\\\\ddot\\theta\\end{bmatrix}+\\begin{bmatrix}0&0\\\\0&12.2625\\end{bmatrix}\\begin{bmatrix}x\\\\\\theta\\end{bmatrix}=\\mathbf0.$$\n\nThe matrix entries have units that match their coordinates: $A$ in kg, $B$ in kg m, $C$ in kg m², and $D$ in N m/rad. The first row is a force equation; the second is a moment equation.",
              "rationale": {
                "whyThisMethod": "The symmetric form follows from kinetic energy and helps check the coupling signs.",
                "commonPitfall": "A matrix with translation and rotation coordinates does not have one shared unit for all its entries."
              },
              "formulaSources": [
                {
                  "label": "Module 11: Two degrees of freedom",
                  "note": "The matrix form of the equations of motion for two coordinates."
                },
                {
                  "label": "2025 Final Exam",
                  "note": "The matrix entries, including the inertia-coupling signs, follow from energy and the coordinate directions in Problem 3."
                }
              ],
              "id": "2025-uas-q3-s4"
            },
            {
              "title": "Find the two natural frequencies",
              "content": "Define $\\lambda=\\omega^2$. The determinant gives:\n\n$$\\det(\\mathbf K-\\lambda\\mathbf M)=\\lambda[(AC-B^2)\\lambda-AD]=0.$$\n\nTherefore, $\\lambda_1=0$ and:\n\n$$\\lambda_2=\\frac{AD}{AC-B^2}=\\frac{D}{C-B^2/A}=36.221538\\,\\mathrm{s^{-2}}.$$\n\nSo, $\\omega_2=6.018433\\,\\mathrm{rad/s}$ and:\n\n$$f_1=0,\\qquad f_2=\\frac{\\omega_2}{2\\pi}=0.957863\\,\\mathrm{Hz}.$$\n\nRadius $R$ drops out because $J_1/R^2=m_1/2$ for a solid cylinder. The radius still determines how far the cylinder rotates when its center moves.",
              "rationale": {
                "whyThisMethod": "Zero horizontal stiffness gives a zero root; the other root comes from the swing coupled to cylinder motion.",
                "commonPitfall": "The fixed-pin pendulum formula neglects the effective-inertia reduction C−B²/A."
              },
              "formulaSources": [
                {
                  "label": "Module 11: Two degrees of freedom",
                  "note": "The dynamic matrix's determinant gives two natural-frequency roots."
                },
                {
                  "label": "2025 Final Exam",
                  "note": "The masses, length, radius, and stiffness come from Problem 3. The calculation explicitly uses gravitational acceleration 9.81 m/s²."
                }
              ],
              "id": "2025-uas-q3-s5"
            },
            {
              "title": "Find the modal ratio with its units",
              "content": "For $\\lambda_1=0$, the second row gives $D\\Theta=0$, so $\\Theta=0$, while $X$ is unrestricted. The first mode is shared translation; ratio $X/\\Theta$ has no finite value. We write mode $[1,0]^T$ with the appropriate coordinate scales.\n\nFor $\\lambda_2>0$, the first row gives $-\\lambda_2AX+\\lambda_2B\\Theta=0$. Therefore:\n\n$$\\frac{X}{\\Theta}=\\frac BA=\\frac{1.25}{20}=0.0625\\,\\mathrm{m/rad}.$$\n\nChoose $\\Theta=1$ as the mode-shape scale, then $X=0.0625$. For a small-angle animation, reduce both by the same factor.",
              "rationale": {
                "whyThisMethod": "Frequency alone does not show how the bodies move together. The mode equation gives the displacement-to-angle ratio, its units, and the translational mode's zero-angle case.",
                "commonPitfall": "Choosing one radian as the vector's angle scale does not allow the animation's physical amplitude to exceed the small-angle range."
              },
              "checkpoint": {
                "prompt": "Is X/Θ dimensionless in this problem?",
                "options": [
                  {
                    "label": "No; its units are m/rad.",
                    "feedback": "We are comparing linear displacement with angle.",
                    "id": "2025-uas-q3-ratio-a"
                  },
                  {
                    "label": "Yes, all modal ratios are dimensionless.",
                    "feedback": "A modal ratio is dimensionless only if both coordinates have the same units.",
                    "id": "2025-uas-q3-ratio-1"
                  },
                  {
                    "label": "Its units are Hz.",
                    "feedback": "Hz measures frequency, not a displacement ratio.",
                    "id": "2025-uas-q3-ratio-2"
                  }
                ]
              },
              "formulaSources": [
                {
                  "label": "Module 11: Two degrees of freedom",
                  "note": "The modal component ratio comes from a row of the dynamic matrix at each natural frequency."
                }
              ],
              "id": "2025-uas-q3-s6"
            },
            {
              "title": "Find nodes in the linear model",
              "content": "A bar point at distance $s$ below the pin has horizontal displacement $u(s)=x-s\\theta$ in the linear model. In the second mode:\n\n$$u(s)=\\left(\\frac{X}{\\Theta}-s\\right)\\theta.$$\n\nThe node condition $u(s)=0$ gives $s=0.0625\\,\\mathrm m=6.25\\,\\mathrm{cm}$ below the pin. Because $s<L$, the node lies within the bar.\n\nIn the first mode, $\\theta=0$ and all bar points have the same displacement as $x$, so **the bar has no node**.\n\nNow check the cylinder. Take material point $P$, located at the lower contact in the reference position. With clockwise cylinder rotation $\\psi=x/R$, its first-order displacement is:\n\n$$u_P=x-R\\psi=0,\\qquad v_P=0.$$\n\nTherefore, **the cylinder's reference bottom point is a linear node in both modes**. The second mode also has the bar node found above.\n\nThis stationary-point condition holds in the linear approximation. For finite motion, that material point's path becomes $x_P=x-R\\sin(x/R)$ and $y_P=R[1-\\cos(x/R)]$, which are not exactly zero. The instantaneous contact point keeps changing. The bar node also stays fixed only to first order; we must use the same approximation for both bodies.",
              "rationale": {
                "whyThisMethod": "A node occurs where translation and rotation cancel at one material point. We check the cylinder and bar using the same linear approximation.",
                "commonPitfall": "Don't accept a linear node on the bar but reject one on the cylinder by applying a finite-motion condition."
              },
              "formulaSources": [
                {
                  "label": "Module 11: Two degrees of freedom",
                  "note": "A node has zero amplitude in a particular mode."
                },
                {
                  "label": "2025 Final Exam",
                  "note": "The node locations follow from the linear kinematics of the bar and cylinder in Problem 3. The results apply to small motion, not large-angle rotational paths."
                }
              ],
              "id": "2025-uas-q3-s7"
            },
            {
              "title": "Check symmetry, stability, and signs",
              "content": "The mass matrix is symmetric, and $AC-B^2=6.770833\\,\\mathrm{kg^2\\,m^2}>0$. The nonzero frequency is also positive. For the second mode, $AX-B\\Theta=20(0.0625)-1.25=0$, so the first row of the mode equation holds.\n\nIf we choose $\\theta$ as positive to the right, the coupling sign becomes positive and the ratio is $X/\\Theta=-0.0625\\,\\mathrm{m/rad}$. The node geometry stays the same: $6.25\\,\\mathrm{cm}$ below the pin. Coordinate signs can change; the physical result must remain the same.",
              "rationale": {
                "whyThisMethod": "A symmetric, positive mass matrix checks kinetic energy, while reversing the angle direction checks sign consistency. Coordinate changes must preserve frequencies and physical node locations."
              },
              "formulaSources": [
                {
                  "label": "Module 11: Two degrees of freedom",
                  "note": "The matrix equations give the determinant and mode-vector checks and show that frequencies stay unchanged under coordinate changes."
                },
                {
                  "label": "Module 3: Energy method",
                  "note": "Positive energy expressions provide a physical check on the calculated mass and stiffness matrices."
                }
              ],
              "id": "2025-uas-q3-s8"
            }
          ],
          "finalAnswer": "$$\\boxed{\\mathbf M=\\begin{bmatrix}20&-1.25\\\\-1.25&5/12\\end{bmatrix},\\qquad\\mathbf K=\\begin{bmatrix}0&0\\\\0&12.2625\\end{bmatrix}}$$\n\n$$\\boxed{f_1=0,\\quad f_2\\approx0.957863\\,\\mathrm{Hz},\\quad(X/\\Theta)_2=0.0625\\,\\mathrm{m/rad}.}$$\n\nFirst mode: $\\Theta=0$ and the bar has no node. Second mode: the bar node lies $6.25\\,\\mathrm{cm}$ below the pin. In both modes, the cylinder's reference bottom point is a linear node. All nodes use the small-motion approximation, not exact rest during finite motion. The numbers use $g=9.81\\,\\mathrm{m/s^2}$.",
          "takeaway": "Suspension-point motion adds a cross term to the kinetic energy. Check the zero mode and ratio units before interpreting nodes."
        },
        "gmd-modes-practice": {
          "title": "Practice: interpret matrices and modes",
          "tags": [
            "two DOF",
            "modes"
          ],
          "intro": "These original exercises connect matrix equations to physical motion. Reference: [Module 11: Free Vibration with Two Degrees of Freedom, pages 3 to 12](https://drive.google.com/file/d/101JZj4sRgKEgocWW6jS8pTCoYfh9Ide9/view).",
          "questions": [
            {
              "prompt": "Remove the coupling spring between two masses. Each mass still has its own spring to a wall. What form does the stiffness matrix take?",
              "explanation": "Remove the physical connection, then check the equations' cross terms.",
              "options": [
                {
                  "label": "All entries are zero.",
                  "feedback": "The wall springs still give each mass stiffness.",
                  "id": "gmd-modes-pr-q1-o1"
                },
                {
                  "label": "The cross entries remain nonzero.",
                  "feedback": "Without a connection or another constraint, the force on each mass does not depend on the other mass's coordinate.",
                  "id": "gmd-modes-pr-q1-o2"
                },
                {
                  "label": "Diagonal, with no cross entries.",
                  "feedback": "Correct. The springs no longer couple the two equations of motion.",
                  "id": "gmd-modes-pr-q1-o3"
                }
              ],
              "id": "gmd-modes-pr-q1"
            },
            {
              "prompt": "For a conservative spring system with consistent coordinates, your result has K12 different from K21. What should you check first?",
              "explanation": "Cross-checking with energy helps find reversed moment signs.",
              "options": [
                {
                  "label": "The force signs and moment arms, or the potential-energy derivatives.",
                  "feedback": "Correct. The stiffness matrix from quadratic energy must be symmetric.",
                  "id": "gmd-modes-pr-q2-o1"
                },
                {
                  "label": "Change the masses immediately to simplify the determinant.",
                  "feedback": "Mass changes do not correct stiffness errors.",
                  "id": "gmd-modes-pr-q2-o2"
                },
                {
                  "label": "Delete one equation.",
                  "feedback": "Two independent coordinates still require two equations.",
                  "id": "gmd-modes-pr-q2-o3"
                }
              ],
              "id": "gmd-modes-pr-q2"
            },
            {
              "prompt": "A symmetric system has modes [1, 1] and [1, −1]. Both masses start with equal and opposite displacements and zero velocity. What is the response?",
              "explanation": "Match the initial-condition vector to a mode vector, not to the sum of its components.",
              "options": [
                {
                  "label": "Both modes must appear.",
                  "feedback": "The initial conditions align exactly with the second mode.",
                  "id": "gmd-modes-pr-q3-o1"
                },
                {
                  "label": "Only mode [1, −1] appears.",
                  "feedback": "Correct. The same-direction mode's coefficient is zero for these conditions.",
                  "id": "gmd-modes-pr-q3-o2"
                },
                {
                  "label": "There is no motion because the total displacement is zero.",
                  "feedback": "A zero sum of displacements does not mean zero spring energy.",
                  "id": "gmd-modes-pr-q3-o3"
                }
              ],
              "id": "gmd-modes-pr-q3"
            }
          ],
          "guidedTasks": [
            {
              "title": "Check the rotational-stiffness units",
              "prompt": "A rigid body has vertical coordinate x and angle θ. Two springs lie at distances l1 and l2 from its center of mass.",
              "workSample": "Your classmate writes $K_{\\theta\\theta}=k_1l_1+k_2l_2$ from $U=\\frac12k_1(x-l_1\\theta)^2+\\frac12k_2(x+l_2\\theta)^2$.",
              "question": {
                "prompt": "What is the correct form of the rotational coefficient?",
                "explanation": "Expand the squared terms in the energy or take the second derivative of U in θ.",
                "options": [
                  {
                    "label": "$k_1+k_2$",
                    "feedback": "This coefficient applies to translation when both springs change length by x.",
                    "id": "gmd-modes-guided-q-o1"
                  },
                  {
                    "label": "$k_1/l_1+k_2/l_2$",
                    "feedback": "The units and dependence on the moment arms do not match the energy.",
                    "id": "gmd-modes-guided-q-o2"
                  },
                  {
                    "label": "$k_1l_1^2+k_2l_2^2$",
                    "feedback": "Correct. The coefficient of θ² contains the squared spring moment arms.",
                    "id": "gmd-modes-guided-q-o3"
                  }
                ]
              },
              "id": "gmd-modes-guided"
            }
          ],
          "essayTasks": [
            {
              "title": "Find the motion from two modes",
              "prompt": "Two masses, each $2\\,\\text{kg}$, share one connecting spring and each have a spring to a wall. All three springs have $k=200\\,\\text{N/m}$. Initially $x_1=20\\,\\text{mm}$ and $x_2=0$; both velocities are zero. Form each mass's D'Alembert balance, find both frequencies and modes, then write both masses' responses. Explain why one frequency is not enough.",
              "sections": [
                "Known and find",
                "Assumptions and model",
                "Analysis",
                "Results and checks"
              ],
              "hints": [
                "The middle spring responds to x1 − x2. Use the same positive direction for both masses.",
                "Form $\\mathbf M$ and $\\mathbf K$, then solve $\\det(\\mathbf K-\\lambda\\mathbf M)=0$.",
                "Express the initial vector as a combination of [1, 1] and [1, −1], then use the zero initial velocities."
              ],
              "rubric": [
                {
                  "label": "Balances and matrices",
                  "fullCredit": "Writes two balances with opposite coupling forces and a symmetric matrix.",
                  "commonPartialError": "Uses separate kx1 and kx2 terms for the middle spring.",
                  "id": "gmd-modes-essay-rubric-1"
                },
                {
                  "label": "Frequencies and modes",
                  "fullCredit": "Obtains two frequencies and the matching modal ratios.",
                  "commonPartialError": "Reports ω² as ω or ignores relative signs.",
                  "id": "gmd-modes-essay-rubric-2"
                },
                {
                  "label": "Initial conditions and response",
                  "fullCredit": "Finds two modal weights of 10 mm and satisfies the initial displacement and velocity conditions.",
                  "commonPartialError": "Uses one mode that does not match the initial vector.",
                  "id": "gmd-modes-essay-rubric-3"
                },
                {
                  "label": "Physical meaning",
                  "fullCredit": "Explains superposition and why the middle spring does not stretch in the same-direction mode.",
                  "commonPartialError": "Gives matrix results without relating them to the motion.",
                  "id": "gmd-modes-essay-rubric-4"
                }
              ],
              "verifiedOutline": "The balances are $2\\ddot x_1+400x_1-200x_2=0$ and $2\\ddot x_2-200x_1+400x_2=0$. We obtain $\\omega_1=10\\,\\text{rad/s}$ with mode $[1,1]^T$, and $\\omega_2=\\sqrt{300}=17{,}32\\,\\text{rad/s}$ with mode $[1,-1]^T$. Because $[20,0]^T=10[1,1]^T+10[1,-1]^T$ in mm, the responses are $x_1=10\\cos(10t)+10\\cos(\\sqrt{300}t)\\,\\text{mm}$ and $x_2=10\\cos(10t)-10\\cos(\\sqrt{300}t)\\,\\text{mm}$. Both derivatives are zero at t = 0. One mode is not enough because the initial vector does not align with either mode.",
              "id": "gmd-modes-essay"
            }
          ]
        }
      }
    },
    "gmd-absorber": {
      "title": "Dynamic vibration absorbers",
      "items": {
        "gmd-absorber-material": {
          "title": "Tune an absorber to a disturbance frequency",
          "tags": [
            "absorber",
            "antiresonance",
            "two DOF"
          ],
          "examHook": {
            "prompt": "A machine faces a continuous sinusoidal force. Can an added mass keep the machine housing nearly still without removing the driving force?",
            "targetOutcome": "You can derive the absorber tuning condition, calculate the added mass's motion, and distinguish antiresonance from the combined system's natural frequencies."
          },
          "keyFormula": {
            "label": "Tuning an undamped absorber",
            "note": "This condition applies to the particular harmonic solution for an exactly tuned, undamped absorber. You still need to check transients and travel limits."
          },
          "body": "We attach a mass $m_a$ and spring $k_a$ to the main mass. The system now has two degrees of freedom. **Antiresonance** is a frequency where the response at one coordinate becomes zero in the ideal model, even though other parts keep moving.\n\n### Example: a still machine housing and a moving absorber\n\nOur example uses a main mass $m=10\\,\\text{kg}$, main spring $k=1000\\,\\text{N/m}$, and force $F_0=10\\,\\text{N}$ at $\\omega=10\\,\\text{rad/s}$. Choose an absorber mass $m_a=1\\,\\text{kg}$.\n\n1. We tune the absorber to the excitation frequency: $k_a=m_a\\omega^2=100\\,\\text{N/m}$.\n2. With ideal tuning, $X=0$. The main mass equation reduces to $-k_aX_a=F_0$.\n3. So, $X_a=-10/100=-0{,}10\\,\\text{m}$. The negative sign means the motion opposes the input force in phase.\n\n$$\\boxed{X=0,\\quad |X_a|=100\\,\\text{mm}}$$\n\nThe absorber needs enough physical space for its 100 mm travel. The combined system also has two new natural frequencies, about $8{,}543$ and $11{,}705\\,\\text{rad/s}$. Both differ from the antiresonance frequency $10\\,\\text{rad/s}$.\n\nThe undamped model doesn't remove the free response due to initial conditions. Here, X = 0 refers to the particular harmonic component. It doesn't guarantee zero total motion at all times after you start the machine.\n\nReference: [Module 12: Dynamic Vibration Absorber, pp. 2 to 6, 19 to 25](https://drive.google.com/file/d/1GRHnr8oPXyKCBRfWbMPficAdZpDpxkJF/view).",
          "microUnits": [
            {
              "title": "Write two force balances",
              "intuition": "The absorber spring connects two masses that can move differently. Its force must appear in both force balances with opposite directions.",
              "formal": "$$\\begin{aligned}m\\ddot x+kx+k_a(x-x_a)&=F_0\\sin\\omega t,\\\\m_a\\ddot x_a+k_a(x_a-x)&=0.\\end{aligned}$$ For harmonic motion, the dynamic matrix is $\\begin{bmatrix}k+k_a-m\\omega^2&-k_a\\\\-k_a&k_a-m_a\\omega^2\\end{bmatrix}$. Use kg for mass, N/m for stiffness, and m for amplitude.",
              "validityBounds": "The initial model neglects damping and spring mass. We can't just add the absorber stiffness to the main spring stiffness in a single-degree-of-freedom model.",
              "decisionCheck": {
                "prompt": "Why can't we model the added absorber mass and spring as just an increase in the main stiffness k?",
                "explanation": "The absorber's relative motion produces the balancing force.",
                "options": [
                  {
                    "label": "The absorber spring exerts no force.",
                    "feedback": "The absorber spring exerts a force, but that force depends on the difference between the two masses' displacements.",
                    "id": "gmd-absorber-u1-q-o1"
                  },
                  {
                    "label": "The absorber mass has its own motion coordinate.",
                    "feedback": "Correct. The system now has two degrees of freedom.",
                    "id": "gmd-absorber-u1-q-o2"
                  },
                  {
                    "label": "The main mass disappears.",
                    "feedback": "The main mass still has inertia even when its harmonic response is zero.",
                    "id": "gmd-absorber-u1-q-o3"
                  }
                ]
              },
              "id": "gmd-absorber-u1"
            },
            {
              "title": "Tune to the excitation frequency",
              "intuition": "We want the main mass to stay still in the harmonic component. The absorber equation gives the stiffness-to-mass ratio that allows this condition.",
              "formal": "From $-k_aX+(k_a-m_a\\omega^2)X_a=0$, the conditions $X=0$ and $X_a\\ne0$ require $k_a-m_a\\omega^2=0$. So, $$k_a=m_a\\omega^2.$$ The first equation then gives $X_a=-F_0/k_a$.",
              "validityBounds": "The target frequency is the excitation frequency. It needn't equal the machine's original natural frequency, though many applications start with a near-resonance problem.",
              "decisionCheck": {
                "prompt": "The machine speed changes, but the absorber mass and spring stay the same. Will X = 0 always hold?",
                "explanation": "Check the machine's speed range before choosing an undamped absorber.",
                "options": [
                  {
                    "label": "Yes, once we install the absorber.",
                    "feedback": "Ideal tuning is exact at only one target frequency.",
                    "id": "gmd-absorber-u2-q-o1"
                  },
                  {
                    "label": "Yes, as long as the main spring stays the same.",
                    "feedback": "The excitation frequency must also match $\\sqrt{k_a/m_a}$.",
                    "id": "gmd-absorber-u2-q-o2"
                  },
                  {
                    "label": "No; the absorber frequency must match the excitation frequency.",
                    "feedback": "Correct. A speed change makes the tuning no longer match.",
                    "id": "gmd-absorber-u2-q-o3"
                  }
                ]
              },
              "id": "gmd-absorber-u2"
            },
            {
              "title": "Distinguish the response zero from the two new peaks",
              "intuition": "Adding an absorber changes the system's natural frequencies. In a typical tuned case, the main response has a zero between two peaks. The absorber doesn't remove every possible resonance.",
              "formal": "The response denominator is $$\\Delta=(k+k_a-m\\omega^2)(k_a-m_a\\omega^2)-k_a^2.$$ We obtain $X=F_0(k_a-m_a\\omega^2)/\\Delta$. A zero of the numerator sets the antiresonance frequency. A zero of the denominator sets a natural frequency of the combined system.",
              "validityBounds": "Don't operate at a root of Δ = 0. The undamped model predicts unbounded amplitude there.",
              "decisionCheck": {
                "prompt": "The main response plot has two peaks and one zero. Which point indicates ideal absorber tuning?",
                "explanation": "Keep the roles of the response function's numerator and denominator separate.",
                "options": [
                  {
                    "label": "The zero of the main response.",
                    "feedback": "Correct. At this point, the absorber force balances the input force on the main mass.",
                    "id": "gmd-absorber-u3-q-o1"
                  },
                  {
                    "label": "The highest peak.",
                    "feedback": "A peak marks resonance of the combined system, not ideal absorption.",
                    "id": "gmd-absorber-u3-q-o2"
                  },
                  {
                    "label": "The average height of the two peaks.",
                    "feedback": "The average amplitude doesn't set the tuning frequency.",
                    "id": "gmd-absorber-u3-q-o3"
                  }
                ]
              },
              "id": "gmd-absorber-u3"
            },
            {
              "title": "Check travel, mass, and frequency range",
              "intuition": "Effective absorption needs absorber motion. An added mass that is too small may need a large travel distance. Absorber damping broadens the useful frequency range but changes the ideal zero-response condition.",
              "formal": "With undamped tuning, $|X_a|=F_0/(m_a\\omega^2)$. If you know the maximum travel $s_{\\max}$, the required mass must satisfy $m_a\\ge F_0/(\\omega^2s_{\\max})$. You still need to check this value against spring forces, structural limits, and frequency changes.",
              "validityBounds": "Don't apply the ideal zero-response condition unchanged to a damped absorber. That analysis needs a complex dynamic matrix and clear design criteria.",
              "decisionCheck": {
                "prompt": "At the same target frequency, you halve the absorber mass and retune the spring. What happens to the ideal absorber amplitude?",
                "explanation": "We need to check the added mass's motion as well as the main machine's motion.",
                "options": [
                  {
                    "label": "It halves.",
                    "feedback": "Retuning also halves the spring stiffness, so the amplitude increases.",
                    "id": "gmd-absorber-u4-q-o1"
                  },
                  {
                    "label": "It doubles.",
                    "feedback": "Correct. $|X_a|=F_0/(m_a\\omega^2)$.",
                    "id": "gmd-absorber-u4-q-o2"
                  },
                  {
                    "label": "It stays the same because the main X is zero.",
                    "feedback": "Zero main response doesn't set the absorber's travel amplitude.",
                    "id": "gmd-absorber-u4-q-o3"
                  }
                ]
              },
              "id": "gmd-absorber-u4"
            }
          ],
          "checkpoints": [
            "I derived the tuning condition from two force balances.",
            "I distinguished antiresonance from the combined system's natural frequencies.",
            "I checked absorber travel and the limits on speed changes."
          ],
          "simulation": {
            "title": "Tuning a vibration absorber",
            "caption": "Sample values for exploration; the drawing follows the system layout. FBD arrows show reference directions, not force magnitudes.",
            "params": [
              {
                "label": "Frequency ratio r",
                "key": "ratio"
              }
            ]
          }
        },
        "gmd-absorber-practice": {
          "title": "Practice: choose the tuning and check its limits",
          "tags": [
            "absorber",
            "design"
          ],
          "intro": "These original practice questions focus on design choices, ideal conditions, and travel limits. Reference: [Module 12: Dynamic Vibration Absorber, pp. 2 to 6, 19 to 25](https://drive.google.com/file/d/1GRHnr8oPXyKCBRfWbMPficAdZpDpxkJF/view).",
          "questions": [
            {
              "prompt": "Two absorbers have the same ka/ma ratio. What can you conclude directly?",
              "explanation": "The same tuning frequency doesn't make every aspect of the systems identical.",
              "options": [
                {
                  "label": "Both absorbers have the same natural frequency.",
                  "feedback": "Correct. The absorber frequency follows from the square root of the ka/ma ratio.",
                  "id": "gmd-absorber-pr-q1-o1"
                },
                {
                  "label": "Both always have the same travel amplitude.",
                  "feedback": "Travel also depends on the absolute ka or ma value and the force.",
                  "id": "gmd-absorber-pr-q1-o2"
                },
                {
                  "label": "Both have the same effect on the combined system's two frequencies.",
                  "feedback": "Their mass ratios relative to the main mass may differ, which changes the combined system's frequencies.",
                  "id": "gmd-absorber-pr-q1-o3"
                }
              ],
              "id": "gmd-absorber-pr-q1"
            },
            {
              "prompt": "An ideal absorber without a damper makes the main harmonic response zero. Does that condition require a continuous loss of energy as heat?",
              "explanation": "In the ideal harmonic component, the main mass stays still, so the external force supplies zero power at that coordinate. The absorber mass can still store kinetic energy.",
              "options": [
                {
                  "label": "Yes; an ideal spring always turns energy into heat.",
                  "feedback": "An ideal spring stores and returns energy. It doesn't release that energy as heat.",
                  "id": "gmd-absorber-pr-q2-o1"
                },
                {
                  "label": "No; the absorber force can balance the force on the main mass.",
                  "feedback": "Correct. This ideal absorption works through force dynamics and doesn't require dissipation.",
                  "id": "gmd-absorber-pr-q2-o2"
                },
                {
                  "label": "Yes; energy always disappears when the main mass stops.",
                  "feedback": "The system's energy doesn't disappear just because one coordinate has zero amplitude.",
                  "id": "gmd-absorber-pr-q2-o3"
                }
              ],
              "id": "gmd-absorber-pr-q2"
            },
            {
              "prompt": "A machine works over a wide speed range. What is the main weakness of an undamped absorber tuned to one speed?",
              "explanation": "Check the full operating range and travel limits, not just one tuning point.",
              "options": [
                {
                  "label": "It can't produce any force.",
                  "feedback": "The absorber produces a spring force that depends on relative motion.",
                  "id": "gmd-absorber-pr-q3-o1"
                },
                {
                  "label": "It always adds infinite damping.",
                  "feedback": "An absorber without a damper doesn't add viscous damping.",
                  "id": "gmd-absorber-pr-q3-o2"
                },
                {
                  "label": "It works over a narrow frequency range, and the combined system has two new resonances.",
                  "feedback": "Correct. Speed changes can move operation away from the response zero or toward a new peak.",
                  "id": "gmd-absorber-pr-q3-o3"
                }
              ],
              "id": "gmd-absorber-pr-q3"
            }
          ],
          "guidedTasks": [
            {
              "title": "Derive the zero-response condition from the absorber equation",
              "prompt": "You want the main X to be zero while the absorber keeps moving.",
              "workSample": "The absorber's harmonic equation is $-k_aX+(k_a-m_a\\omega^2)X_a=0$. With $X=0$ and $X_a\\ne0$, we get ...",
              "question": {
                "prompt": "Which relation must hold?",
                "explanation": "This condition makes the absorber frequency equal to the excitation frequency.",
                "options": [
                  {
                    "label": "$k_a+m_a\\omega^2=0$",
                    "feedback": "Positive mass and stiffness can't satisfy this relation. The dynamic term has a different sign.",
                    "id": "gmd-absorber-guided-q-o1"
                  },
                  {
                    "label": "$k_a=m_a\\omega^2$",
                    "feedback": "Correct. The coefficient of Xa must be zero.",
                    "id": "gmd-absorber-guided-q-o2"
                  },
                  {
                    "label": "$k_a=m_a\\omega$",
                    "feedback": "One power of ω is missing, so the units don't match.",
                    "id": "gmd-absorber-guided-q-o3"
                  }
                ]
              },
              "id": "gmd-absorber-guided"
            }
          ],
          "essayTasks": [
            {
              "title": "Design from the travel limit",
              "prompt": "A machine receives a harmonic force $F_0=10\\,\\text{N}$ at $\\omega=10\\,\\text{rad/s}$. You want to use an ideal undamped absorber. The absorber's motion amplitude must not exceed $50\\,\\text{mm}$. Find the minimum absorber mass and matching stiffness. Then explain three checks you still need before using the result in a real design.",
              "sections": [
                "Known and find",
                "Assumptions and model",
                "Analysis",
                "Results and checks"
              ],
              "hints": [
                "With ideal tuning, use the absorber force to balance the input force.",
                "Combine $k_a=m_a\\omega^2$ with $|X_a|=F_0/k_a\\le s_{\\max}$.",
                "Find the mass and stiffness limits. Then check speed changes, the two combined-system frequencies, damping and transients, and space for motion."
              ],
              "rubric": [
                {
                  "label": "Model and assumptions",
                  "fullCredit": "States the undamped absorber model, the particular harmonic component, and tuning to the force frequency.",
                  "commonPartialError": "Claims the result applies at all frequencies and for all initial conditions.",
                  "id": "gmd-absorber-essay-rubric-1"
                },
                {
                  "label": "Deriving the limit",
                  "fullCredit": "Combines the tuning condition and travel limit with the correct inequality.",
                  "commonPartialError": "Assumes a smaller mass always reduces travel.",
                  "id": "gmd-absorber-essay-rubric-2"
                },
                {
                  "label": "Mass and stiffness",
                  "fullCredit": "Finds the minimum ma of 2 kg and ka = 200 N/m.",
                  "commonPartialError": "Uses 50 mm without converting to meters.",
                  "id": "gmd-absorber-essay-rubric-3"
                },
                {
                  "label": "Design checks",
                  "fullCredit": "Names at least three checks: frequency changes, combined-system resonances, transients and damping, travel and spring forces, or structural limits.",
                  "commonPartialError": "Concludes the machine must stay still and safe based on one ideal condition.",
                  "id": "gmd-absorber-essay-rubric-4"
                }
              ],
              "verifiedOutline": "The tuning condition is $k_a=m_a\\omega^2$. The travel limit gives $F_0/(m_a\\omega^2)\\le0{,}050\\,\\text{m}$, so $m_a\\ge10/[10^2(0{,}050)]=2\\,\\text{kg}$. For the minimum mass, $k_a=2(10^2)=200\\,\\text{N/m}$. This result gives an absorber amplitude of 50 mm in the particular harmonic component. Before a real design, check speed changes, the combined system's two natural frequencies, and the effects of damping and transients. Also check spring forces, space for spring motion, and the strength limits of the connections. You also need the main mass and its spring stiffness to find the combined system's resonances.",
              "id": "gmd-absorber-essay"
            }
          ]
        }
      }
    }
  }
};
