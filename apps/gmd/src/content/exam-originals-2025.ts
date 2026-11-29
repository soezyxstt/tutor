import type { ProblemItem } from '@tutor/core';

/** English prompts compared against the exam papers; source diagrams redrawn. */
export const originals2025: Partial<Record<string, { original: string; examFigures: NonNullable<ProblemItem['examFigures']> }>> = {
  "2025-uts1-q1": {
    "original": "1. [30%] A rack and gears system is supported by a spring with a stiffness of $k$, and is connected to a rigid uniform bar $m_2$, as shown in the following figure. The rack has a mass of $m_1$ and translates vertically with generalized coordinate $x$. The rack meshes with a gear of a radius $r$ and a mass moment of inertia $J_{ro}$. Meanwhile, the uniform bar $m_2$ has a mass moment of inertia $J_O$ with respect to its center of gravity. The bar is supported by a roller pin at point $O$ and a spring $k$.\n\n$$J_O=\\frac{1}{12}m_2(2\\ell)^2=\\frac{1}{3}m_2\\ell^2$$\n\na. [15%] Derive the equation of motion of the system.\n\nb. [10%] Find the equivalent mass $m_{eq}$ and equivalent spring stiffness $k_{eq}$ of the system.\n\nc. [5%] Find the natural frequency of the system.",
    "examFigures": [
      {
        "src": "/exam-figures/gmd-2025-uts1-q1.svg",
        "alt": "Rack m₁ with two gears Jᵣₒ and radius r, vertical coordinate x, and two springs k. Pin O bisects the bar m₂ in halves ℓ.",
        "page": 1
      }
    ]
  },
  "2025-uts1-q2": {
    "original": "2. [45%] A rigid uniform bar with a mass of $m$ and a length of $L$ is pinned at point $O$, as shown in the figure below. The bar is supported by a damper with a damping coefficient, $c$, and a spring with a stiffness, $k$.\n\nThe following graph shows the system’s response after giving an initial condition.\n\na. [10%] Draw the free body diagram of the system.\n\nb. [10%] Derive the equation of motion in terms of $m$, $c$, $k$, $L$, and $a$. Given that the mass moment of inertia of bar with respect to its center of gravity is $J=\\frac{1}{12}mL^2$.\n\nc. [5%] Based on the graph, determine the damping ratio of the system.\n\nd. [10%] Determine the undamped natural frequency, and the damped natural frequency.\n\ne. [10%] Given that bar’s mass is $m=1$ kg, $a=1$ m, and $L=4$ m. Calculate the damping coefficient $c$ and the spring’s stiffness $k$.",
    "examFigures": [
      {
        "src": "/exam-figures/gmd-2025-uts1-q2.svg",
        "alt": "Bar m pinned at O on the right with a damper c at the left and a spring k a distance a from O. The bar length is L.",
        "page": 1
      },
      {
        "src": "/exam-figures/gmd-2025-uts1-q2-graph.svg",
        "alt": "Damped response θ versus time, marking 0.20° at 0.00 s and 0.11° at 0.46 s.",
        "page": 2
      }
    ]
  },
  "2025-uts1-q3": {
    "original": "3. [25%] Practicum Questions\n\na. [10%] In the dynamic method of a mass-spring system, you measure the oscillation period $T$ with a stopwatch after giving an initial condition. How does adding mass affect the oscillation period of the system? Please elaborate on your answer.\n\nb. [15%] Based on JIS B 2704-1:2018, the stiffness of coil spring can be determined by the equation:\n\n$$k=\\frac{Gd^4}{8n_aD^3},$$\n\nwhere $G$ is the shear modulus, $d$ is the diameter of the coil spring, $D$ is the spring nominal diameter, and $n_a$ is the number of active coils.\n\n(i) Which measuring instrument would you use to measure $d$? Briefly explain why do you use it?\n\n(ii) How would you determine $D$ in practicum?\n\n(iii) Is the $n_a$ always an integer number? Please elaborate on your answer.",
    "examFigures": []
  },
  "2025-uts2-q1": {
    "original": "1. A machine with total mass $M=500$ kg is supported using a uniform rigid beam with mass $m_1$ as depicted in Figure 1. Right in the middle of the beam, a spring with stiffness $k$ suspends the beam. Other than that, there is a damper with damping constant $c$ installed at $0.25\\,L$ from the hinge. Due to a rotating unbalance with mass $m$ and eccentricity $r_1$ within the machine, the machine and its support vibrate with small dynamic angle $\\theta$.\n\na. [10%] Draw free body diagram of the system.\n\nb. [10%] Derive the equation of motion.\n\nc. [10%] Find $\\theta(t)$ under steady-state condition.\n\nd. [10%] Calculate the amplitude of the total force transmitted vertically to the floor through the spring and the damper.",
    "examFigures": [
      {
        "src": "/exam-figures/gmd-2025-uts2-q1.svg",
        "alt": "Figure 1. Beam m₁ with c at L/4, k at L/2 and the machine at L. The unbalanced mass has eccentricity r₁, phase ωt, and force mω²r₁.",
        "page": 1
      }
    ]
  },
  "2025-uts2-q2": {
    "original": "2. A two degree of freedom vibration system consists of a solid cylinder with mass $m_1$ and mass moment inertia $J_G=0.5\\,mR^2$. The cylinder lies on a plane with inclination $30^\\circ$. A spring with stiffness $k_1$ suspends the cylinder on the left-hand side, while another spring with stiffness $k_2$ connects the outest side of the cylinder and a hanging mass $m_2$ through a pulley. Due to initial disturbance, the system vibrates. During the vibration, the cylinder rolls with no slip.\n\na. [10%] Draw the free body diagram.\n\nChoose $x_1$ and $x_2$ as the coordinate systems representing oscillatory motion of the cylinder center and the hanging mass, respectively.\n\nb. [10%] Derive the equation of motion in form of matrix.",
    "examFigures": [
      {
        "src": "/exam-figures/gmd-2025-uts2-q2.svg",
        "alt": "Figure 2. Cylinder m₁ on a 30° incline, with k₁ to its center and tangent k₂ passing over a pulley to hanging m₂. x₁ points up the slope and x₂ down.",
        "page": 2
      }
    ]
  },
  "2025-uts2-q3": {
    "original": "3. The vibration system depicted in Fig 3 consists of two disks with mass moment inertia $J_1=1$ kg.m² and $J_2=2$ kg.m². Both disks are connected to each other with a torsional beam with length $L=0.8$ m and stiffness $k_T=4$ Nm/rad. Thus, the equation of motion is expressed as:\n\n$$\\begin{bmatrix}1&0\\\\0&2\\end{bmatrix}\\begin{bmatrix}\\ddot{\\theta}_1\\\\\\ddot{\\theta}_2\\end{bmatrix}+\\begin{bmatrix}4&-4\\\\-4&4\\end{bmatrix}\\begin{bmatrix}\\theta_1\\\\\\theta_2\\end{bmatrix}=\\begin{bmatrix}0\\\\0\\end{bmatrix}$$\n\na. [10%] Calculate the natural frequencies, i.e., $\\omega_{n1}$ and $\\omega_{n2}$ and the mode shapes $\\theta_1/\\theta_2$.\n\nb. [10%] Find the location of nodes for each mode shape.\n\nNote: Nodes are points that stay at rest all time.",
    "examFigures": [
      {
        "src": "/exam-figures/gmd-2025-uts2-q3.svg",
        "alt": "Figure 3. Two disks with inertias J₁ and J₂ are linked by a shaft and central bearing. Both angular coordinates are marked.",
        "page": 2
      }
    ]
  },
  "2025-uts2-q4": {
    "original": "4. Fig. 4 depicts the system response as a bump test is applied to the vibration system in practicum.\n\na. [5%] Estimate the damped natural frequency of the system in Hz. Assume that the damping ratio is very small.\n\nb. [5%] Calculate the critical speed (RPM) of the motor at which resonance occurs.\n\nc. [10%] How much is the theoretical phase angle when the system is operated at any frequency above its natural frequency? What does this physically mean? You may complete your answer with graphical illustration.",
    "examFigures": [
      {
        "src": "/exam-figures/gmd-2025-uts2-q4.svg",
        "alt": "Figure 4. An experimental bump-test trace decays. The 67 ms bracket spans two peak-to-peak intervals.",
        "page": 3
      }
    ]
  },
  "2025-uas-q1": {
    "original": "1. [20%] Figure 1 depicts a homogenous rigid bar with mass $m=3$ kg and length $L=4$ m is hinged at a point located at $0.25\\,L$ from its left end. The left end and the right end are respectively suspended by a damper with damping constant $c=6$ Ns/m and a spring with stiffness $k=1$ N/m. Due to a small initial angular displacement, the system vibrates.\n\na. [5%] Draw the free body diagram of the system under dynamic condition.\n\nb. [5%] Derive the equation of motion.\n\nc. [10%] Derive $\\theta(t)$ for given initial condition $\\theta(0)=0.1$ rad and $\\dot{\\theta}(0)=0$.",
    "examFigures": [
      {
        "src": "/exam-figures/gmd-2025-uas-q1.svg",
        "alt": "Figure 1. A rigid bar has damper c on the left, a pin at 0.25L, center Jɢ at 0.50L, and spring k at the right. θ(t) is clockwise.",
        "page": 1
      }
    ]
  },
  "2025-uas-q2": {
    "original": "2. [30%] For the vibration system depicted in Figure 2,\n\na. [5%] Draw the free body diagram under dynamic condition.\n\nb. [5%] Derive the equation of motion.\n\nc. [10%] Calculate $x(t)$, i.e., steady-state vibration response.\n\nd. [10%] Calculate the amplitude of total force transmitted to the floor through spring $k_1$ & damper $c$.",
    "examFigures": [
      {
        "src": "/exam-figures/gmd-2025-uas-q2.svg",
        "alt": "Figure 2. The pulley at O has radii r and 2r, inertia J₀, k₂ at the inner radius, and mass m at the outer radius. Force and x(t) point down; k₁ and c connect the mass to the floor.",
        "page": 2
      }
    ]
  },
  "2025-uas-q3": {
    "original": "3. [50%] A 2–d.o.f. vibration system shown in Figure 3, consists of a solid cylinder with mass $m_1=10$ kg and radius $R=0.1$ m that purely rolls on a floor with no slip, as well as a hanging homogenous rigid bar with mass $m_2=5$ kg and length $L=0.5$ m. The cylinder and the bar vibrate independently, as indicated by $x(t)$ and $\\theta(t)$, respectively. Assume that $\\theta$ is always less than $0.1$ rad.\n\na. [10%] Draw the free body diagram of the system under dynamic condition.\n\nb. [10%] Derive the equation of motion in form of matrix.\n\nc. [10%] Find the natural frequencies of the system (in Hz).\n\nd. [10%] Calculate the mode shapes of the system, which is $x/\\theta$.\n\ne. [10%] Find the nodes, which is a point that stays at rest all time. Indicate the nodes on your drawing, for each mode.",
    "examFigures": [
      {
        "src": "/exam-figures/gmd-2025-uas-q3.svg",
        "alt": "Figure 3. Cylinder m₁ with radius R rests on a floor and a rigid bar hangs from its center. x(t) points right and θ(t) from vertical toward the bar.",
        "page": 2
      }
    ]
  }
};
