import type { CourseTranslation } from '@tutor/core';

// Reviewed English navigation and first learning unit; expanded by static authoring.
export const english: CourseTranslation = {
  "title": "Basic Mechanical Vibrations",
  "subtitle": "Lessons, concept practice, and 25 worked problems from eight exam sets, 2023 to 2025.",
  "semester": "Semester 1",
  "modules": {
    "gmd-basics": {
      "title": "Fundamentals and free vibration",
      "items": {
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
          "body": "Start with the motion that the system is actually allowed to undergo. **Degrees of freedom** are the number of independent coordinates required to specify the system's position. Two bodies connected by an inextensible cable may still have only one degree of freedom. A rod that can both translate vertically and rotate has two.\n\n### Example: initial conditions determine amplitude\n\nConsider a learning example with $m=2\\,\\text{kg}$ and $k=200\\,\\text{N/m}$. The mass starts at $x_0=20\\,\\text{mm}$ with $v_0=0{,}10\\,\\text{m/s}$.\n\n1. Convert displacement to $0{,}020\\,\\text{m}$, then calculate $\\omega_n=\\sqrt{200/2}=10\\,\\text{rad/s}$.\n2. The cosine coefficient equals $x_0$. The sine coefficient must produce the initial velocity: $v_0/\\omega_n=0{,}010\\,\\text{m}$.\n3. Thus, $x(t)=0{,}020\\cos(10t)+0{,}010\\sin(10t)\\,\\text{m}$. Check by substituting $t=0$ and differentiating with respect to time.\n\n$$\\boxed{A=\\sqrt{x_0^2+(v_0/\\omega_n)^2}=22{,}36\\,\\text{mm},\\quad T_n=0{,}6283\\,\\text{s}}$$\n\nThe amplitude exceeds the initial displacement because the mass also carries energy from its initial velocity. Note that an angular frequency of $10\\,\\text{rad/s}$ is not $10\\,\\text{Hz}$.\n\n### Source scope\n\nOlder modules use the code MS3110; recent exams use MS3104. We match the terms and basic models to the source content, not to the year in which a file was uploaded.\n\nReferences: [Module 1: Introduction to mechanical vibrations, pp. 12–23](https://drive.google.com/file/d/11tqcS6DJzEqbM5USc2cFSHzbe5YLBR_w/view); [Module 2: Undamped one-degree-of-freedom vibration, pp. 2–17](https://drive.google.com/file/d/12aIDHkwa0stnL1DKju9xZoJHmwZGR8RG/view).",
          "microUnits": [
            {
              "id": "gmd-basics-u1",
              "title": "Choose coordinates and the zero position",
              "intuition": "Choose coordinates that make the constraints between parts easy to write. For a vertical spring, we usually measure displacement from the equilibrium position after hanging the load.",
              "formal": "If $y$ is measured from the unloaded spring length, $m\\ddot y=mg-ky$. Write $y=\\Delta+x$ and $k\\Delta=mg$. We obtain $m\\ddot x+kx=0$. Here $m$ is mass (kg), $k$ is stiffness (N/m), $g$ is gravitational acceleration (m/s²), and $\\Delta$ and $x$ are lengths (m).",
              "validityBounds": "Removing mg applies to a linear translational spring with constant gravity. For a pendulum, gravity still provides the restoring moment.",
              "decisionCheck": {
                "id": "gmd-basics-u1-q",
                "prompt": "You move the zero of a vertical spring from its unloaded length to static equilibrium. What changes?",
                "options": [
                  {
                    "id": "gmd-basics-u1-q-o1",
                    "label": "The frequency changes because weight disappears.",
                    "feedback": "Weight still acts. Moving the zero position only removes the constant term from the equation."
                  },
                  {
                    "id": "gmd-basics-u1-q-o2",
                    "label": "The constant term disappears; the frequency stays the same.",
                    "feedback": "Correct. Stiffness and mass do not change when we move the zero position."
                  },
                  {
                    "id": "gmd-basics-u1-q-o3",
                    "label": "The effective mass becomes zero.",
                    "feedback": "Mass still provides inertia even when static forces balance."
                  }
                ],
                "explanation": "Substituting $y=\\Delta+x$ gives $m\\ddot x+kx=mg-k\\Delta=0$. The coefficients $m$ and $k$ stay the same."
              }
            },
            {
              "id": "gmd-basics-u2",
              "title": "Use consistent signs for forces and inertia",
              "intuition": "Choose a positive direction, then draw the real forces on the isolated body. D’Alembert's principle adds an inertia force to help form the balance.",
              "formal": "For a mass: $\\sum F_{\\text{real}}-m\\ddot x=0$. For a body rotating about a fixed point: $\\sum M_O-J_O\\ddot\\theta=0$. The inertia force is not an additional contact force. Distinguish its arrow with a dashed line. $J_O$ is mass moment of inertia (kg m²), $\\theta$ is angle (rad), and $M_O$ is moment of force (N m).",
              "validityBounds": "Do not count inertia twice: choose either D’Alembert's balance with zero on the right or Newton's form, then stay consistent.",
              "decisionCheck": {
                "id": "gmd-basics-u2-q",
                "prompt": "A spring pulls the mass left when $x>0$. With right positive, which balance is correct?",
                "options": [
                  {
                    "id": "gmd-basics-u2-q-o1",
                    "label": "$-kx-m\\ddot x=0$",
                    "feedback": "Correct. The real force points left and the inertia term has a negative sign."
                  },
                  {
                    "id": "gmd-basics-u2-q-o2",
                    "label": "$kx-m\\ddot x=0$",
                    "feedback": "The spring-force sign is wrong. The spring must pull back toward equilibrium."
                  },
                  {
                    "id": "gmd-basics-u2-q-o3",
                    "label": "$-kx-m\\ddot x=m\\ddot x$",
                    "feedback": "Inertia is counted twice. The right side of a D’Alembert balance must be zero."
                  }
                ],
                "explanation": "The balance $-kx-m\\ddot x=0$ is equivalent to $m\\ddot x+kx=0$. For $x>0$, acceleration is negative."
              }
            },
            {
              "id": "gmd-basics-u3",
              "title": "Distinguish frequency, period, and initial conditions",
              "intuition": "Mass and stiffness determine the rate of oscillation. How the body is released determines its amplitude and phase. We need the initial displacement and velocity to write a particular response.",
              "formal": "$$\\omega_n=\\sqrt{k/m},\\quad f_n=\\frac{\\omega_n}{2\\pi},\\quad T_n=\\frac{2\\pi}{\\omega_n}.$$ Frequency $f_n$ is in Hz, period $T_n$ in seconds, and $\\omega_n$ in rad/s. For $x=A\\cos(\\omega_n t-\\phi)$, amplitude $A=\\sqrt{x_0^2+(v_0/\\omega_n)^2}$.",
              "validityBounds": "These formulas apply to a linear undamped free system. Increasing amplitude can change frequency if the spring or geometry is no longer linear.",
              "decisionCheck": {
                "id": "gmd-basics-u3-q",
                "prompt": "The same mass is released from twice the initial displacement. The spring stays linear and the initial velocity is zero. What do you predict?",
                "options": [
                  {
                    "id": "gmd-basics-u3-q-o1",
                    "label": "The period doubles.",
                    "feedback": "Period does not depend on amplitude in this linear model."
                  },
                  {
                    "id": "gmd-basics-u3-q-o2",
                    "label": "The frequency doubles.",
                    "feedback": "Frequency depends on k/m, which stays the same."
                  },
                  {
                    "id": "gmd-basics-u3-q-o3",
                    "label": "Amplitude doubles; period stays the same.",
                    "feedback": "Correct. Initial conditions change the size of the motion, not the linear model's frequency."
                  }
                ],
                "explanation": "If $v_0=0$, the response is $x=x_0\\cos\\omega_n t$. Doubling $x_0$ does not change the argument of the cosine."
              }
            },
            {
              "id": "gmd-basics-u4",
              "title": "Check the small-angle condition",
              "intuition": "For a pendulum, weight restores the body toward its lowest position. We can approximate the sine by the angle only when the angular displacement is sufficiently small.",
              "formal": "A point-mass pendulum satisfies $mL^2\\ddot\\theta+mgL\\sin\\theta=0$. If $\\sin\\theta\\approx\\theta$, we obtain $\\omega_n=\\sqrt{g/L}$. For a rigid rod, replace $mL^2$ with $J_O$ and use the distance to its center of mass as the weight moment arm.",
              "validityBounds": "Use radians in the sine approximation. At large amplitudes, pendulum period depends on amplitude; the small-angle formula is no longer exact.",
              "decisionCheck": {
                "id": "gmd-basics-u4-q",
                "prompt": "A pendulum has an initial displacement of 60°. How should you use the small-angle frequency formula?",
                "options": [
                  {
                    "id": "gmd-basics-u4-q-o1",
                    "label": "Use it as an exact result because mass does not appear.",
                    "feedback": "The absence of mass does not make the small-angle approximation valid at large angles."
                  },
                  {
                    "id": "gmd-basics-u4-q-o2",
                    "label": "State that it is an approximation, or use the full sine model.",
                    "feedback": "Correct. We need to respect the limit of the geometric approximation."
                  },
                  {
                    "id": "gmd-basics-u4-q-o3",
                    "label": "Convert 60° to radians, then treat the result as exact.",
                    "feedback": "Unit conversion is necessary but does not eliminate the error in sin θ ≈ θ."
                  }
                ],
                "explanation": "Converting to radians fixes the units. The model's accuracy still depends on the size of the angle."
              }
            }
          ],
          "derivations": [
            {
              "id": "gmd-basics-deriv-ic",
              "title": "From the general solution to two initial conditions",
              "content": "Start with $x=C\\cos\\omega_n t+D\\sin\\omega_n t$. At $t=0$, we obtain $x_0=C$. Differentiate: $\\dot x=-C\\omega_n\\sin\\omega_n t+D\\omega_n\\cos\\omega_n t$. Substituting $t=0$ gives $v_0=D\\omega_n$, so $D=v_0/\\omega_n$. Both constants now have units of length."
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
                "key": "amplitude",
                "label": "Initial displacement"
              },
              {
                "key": "zeta",
                "label": "Damping ratio ζ"
              }
            ]
          }
        },
        "gmd-basics-practice": {
          "title": "Practice: choose the model before calculating"
        },
        "gmd-2023-uts1-1": {
          "title": "Period, static deflection, and energy"
        },
        "gmd-study-guide": {
          "title": "Choose a study sequence and check exam coverage",
          "body": "Start with the lessons if you need to organize the concepts. If you are preparing for an exam, select **By exam** in the table of contents, then open the problem you want to study. Each worked problem includes the given information, what to find, model assumptions, calculation steps, and reasons for choosing the method.\n\n## A study sequence you can follow\n\n1. **Build the model.** Choose coordinates, draw forces and inertia terms, and establish the motion constraints between parts.\n2. **Choose the response type.** Distinguish free vibration, harmonic forcing, base excitation, and two-degree-of-freedom systems.\n3. **Follow the solution step by step.** Try the decision check before revealing the reasoning or the next result.\n4. **Work through the practice.** Start with concept questions, continue to guided tasks, then write an essay with progressively less help.\n\nWhen using a simulation, press Play/Pause and adjust the available parameters. The motion, graph, and readouts come from the same model. Dashed arrows in a free-body diagram indicate D'Alembert inertia forces or couples. Example values in symbolic problems have a specific label.\n\n## Available exams\n\n| Academic year group | Midterm 1 | Midterm 2 | Final exam |\n| --- | --- | --- | --- |\n| 2023 | 3 problems | 3 problems | Not in the source folder |\n| 2024 | 3 problems | 3 problems | 3 problems |\n| 2025 | 3 problems | 4 problems | 3 problems |\n\nAll 25 main problems include their subquestions. The year grouping follows the source folders and academic years on the papers. The 2024 final exam took place in January 2025.\n\nFor the 2024 final exam, the source contains pages 1 through 3 of four pages. All three problems and their total weight of 100% are readable; the fourth page is unavailable. The solutions derive the required equations from the lecture material. The 2024 Midterm 1 has a PDF and a photograph with different marks; the solutions cover both versions' requests.\n\n## References and limits\n\nThe lessons summarize Modules 1 through 12, including both parts of Module 6 and supporting worked examples. Older materials use **MS3110**, while the latest exams use **MS3104**. The ten chapters are organized by topic so that you can apply a concept across different exams.\n\nEvery worked problem includes the original paper and source link. If a numerical value is unavailable, the answer remains symbolic. If a calculation exceeds the small-angle limit or the source contains a typo, the corresponding problem explains it.\n\n- [Exam archive](https://drive.google.com/drive/u/0/folders/1InMTwxy3bBhfg7JZLz-k34y1T-9DoHA-)\n- [Lecture material](https://drive.google.com/drive/folders/1ErM3YgnK_VHI9v0bpUXZOgPiz3PnuOJa)\n\nSelect Indonesian or English in the language settings. Original exam evidence retains its original language.",
          "checkpoints": [
            "I can find problems by year and exam type.",
            "I can distinguish source data from simulation example values.",
            "I check the assumptions before applying a formula."
          ]
        },
        "2025-uts1-q3": {
          "title": "Added mass and helical spring dimensions"
        }
      }
    },
    "gmd-energy": {
      "title": "Energy and equivalent parameters",
      "items": {
        "gmd-energy-material": {
          "title": "Connect the motion through energy"
        },
        "gmd-energy-practice": {
          "title": "Practice: keep the coordinate consistent"
        },
        "gmd-2023-uts1-2": {
          "title": "Rolling sphere and bell-crank lever"
        },
        "2025-uts1-q1": {
          "title": "Rack, two gears, and a centrally supported rod"
        }
      }
    },
    "gmd-viscous": {
      "title": "Viscous damping and identification",
      "items": {
        "gmd-viscous-material": {
          "title": "Identify damping from the response shape"
        },
        "gmd-viscous-practice": {
          "title": "Practice: select the right peak data"
        },
        "gmd-2023-uts1-3": {
          "title": "Pendulum with a spring and damper"
        },
        "gmd-2024-uts1-1": {
          "title": "Determine k and c from angular decay"
        },
        "gmd-2024-uts1-2": {
          "title": "Upright rod, stability, and overdamping"
        },
        "gmd-2024-uas-1": {
          "title": "Identify spring stiffness and damping in a hinged beam"
        },
        "2025-uts1-q2": {
          "title": "Find damping and stiffness from two angular peaks"
        },
        "2025-uas-q1": {
          "title": "Initial response of a rod pinned at one-quarter length"
        }
      }
    },
    "gmd-coulomb": {
      "title": "Dry friction damping",
      "items": {
        "gmd-coulomb-material": {
          "title": "Recognize friction from the decrease in amplitude"
        },
        "gmd-coulomb-practice": {
          "title": "Practice: determine when the motion stops"
        },
        "gmd-2024-uts1-3": {
          "title": "Assess spring and damping test results"
        }
      }
    },
    "gmd-harmonic": {
      "title": "Harmonic forcing and phase",
      "items": {
        "gmd-harmonic-material": {
          "title": "Connect force, frequency, and phase"
        },
        "gmd-harmonic-practice": {
          "title": "Practice: interpret amplitude and phase"
        },
        "gmd-2023-uts2-1": {
          "title": "Forced pendulum and wall force"
        },
        "2025-uts2-q4": {
          "title": "Read two periods and the phase above resonance"
        },
        "2025-uas-q2": {
          "title": "Two-radius pulley under harmonic forcing"
        }
      }
    },
    "gmd-unbalance": {
      "title": "Rotating unbalance",
      "items": {
        "gmd-unbalance-material": {
          "title": "When force increases with rotational speed"
        },
        "gmd-unbalance-practice": {
          "title": "Practice: explain the effect of rotational speed"
        },
        "gmd-2024-uas-2": {
          "title": "Counter-rotating rotors and floor force"
        },
        "2025-uts2-q1": {
          "title": "Unbalanced rotor on an end-pivoted rod"
        }
      }
    },
    "gmd-isolation": {
      "title": "Vibration isolation",
      "items": {
        "gmd-isolation-material": {
          "title": "Separate base motion from mass motion"
        },
        "gmd-isolation-practice": {
          "title": "Practice: determine what is transmitted"
        },
        "gmd-2023-uts2-3": {
          "title": "Isolation, sensors, and coordinate selection"
        },
        "gmd-2024-uts2-1": {
          "title": "Design a suspension for a sinusoidal road"
        }
      }
    },
    "gmd-measurement": {
      "title": "Vibration instruments",
      "items": {
        "gmd-measurement-material": {
          "title": "Select an instrument for its frequency range"
        },
        "gmd-measurement-practice": {
          "title": "Practice: assess a measurement against its error limit"
        },
        "gmd-2024-uts2-3": {
          "title": "Read speed and phase from rotor data"
        }
      }
    },
    "gmd-modes": {
      "title": "Two degrees of freedom and mode shapes",
      "items": {
        "gmd-modes-material": {
          "title": "Find two frequencies and their motion patterns"
        },
        "gmd-modes-practice": {
          "title": "Practice: interpret matrices and modes"
        },
        "gmd-2023-uts2-2": {
          "title": "Rotating cylinder connected to a sliding mass"
        },
        "gmd-2024-uts2-2": {
          "title": "Vertical and rotational motion of a two-mass rod"
        },
        "gmd-2024-uas-3": {
          "title": "Two-mass approximation of axial rod vibration"
        },
        "2025-uts2-q2": {
          "title": "Rolling cylinder and suspended mass"
        },
        "2025-uts2-q3": {
          "title": "Two free disks connected by a torsional shaft"
        },
        "2025-uas-q3": {
          "title": "Rolling cylinder with a suspended rod"
        }
      }
    },
    "gmd-absorber": {
      "title": "Dynamic vibration absorbers",
      "items": {
        "gmd-absorber-material": {
          "title": "Tune an absorber to a disturbance frequency"
        },
        "gmd-absorber-practice": {
          "title": "Practice: choose the tuning and check its limits"
        }
      }
    }
  }
};
