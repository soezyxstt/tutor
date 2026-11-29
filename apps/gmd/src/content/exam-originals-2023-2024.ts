import type { ProblemItem } from '@tutor/core';

type VerifiedOriginal = {
  original: string;
  pages?: number[];
  figures?: ProblemItem['examFigures'];
};

// Verified question wording and question figures only; no scan or annotations.
const originals: Record<string, VerifiedOriginal> = {
  "gmd-2023-uts1-1": {
    "original": "1. [30%] Conceptual Questions\n\na. [10%] Consider a system with the equation of motion: $m\\ddot x+c\\dot x+kx=0$. If $m=1$ kg, $c=1$ Ns/m and $k=16$ N/m, calculate the oscillation period of $x(t)$, i.e. $T_d$.\n\nb. [10%] For a simple mass-spring system, prove that the natural frequency of the system is $\\omega_n=\\sqrt{k/m}=\\sqrt{g/\\Delta}$, where $g$ represents the gravitational constant and $\\Delta$ is the static deflection.\n\nc. [10%] In a damped vibration system, why can't energy method be used to determine the equation of motion?"
  },
  "gmd-2023-uts1-2": {
    "original": "2. [30%] Undamped Vibration System\nA mechanical system consists of a sphere, a bell crank lever and springs as shown in the following figure. The sphere rolls on the floor with no slip. It has mass moment of inertia of $J_1$ around its center of gravity, mass of $m_1$ and radius of $r$. The bell crank lever, which has mass moment of inertia $J_0$, is connected to a sphere using a massless wire that is maintained tense all time.\n\na. [15%] Derive the equation of motion of the system.\n\nb. [15%] Find the equivalent mass and equivalent spring stiffness of the system.",
    "figures": [
      {
        "src": "/exam-figures/gmd-2023-uts1-2.svg",
        "alt": "Sphere of mass m₁ and moment of inertia J₁ rolls without slip, connected by spring k₁ to a wall and a wire to a bell crank about O. The crank has vertical arm ℓ₁ and horizontal arm ℓ₂; spring k₂ joins the right end to the ground.",
        "page": 1
      }
    ]
  },
  "gmd-2023-uts1-3": {
    "original": "3. [40%] Damped Vibration System\nA pendulum with mass of $m$ is supported by a spring and a damper. The pendulum oscillates around its equilibrium position with small angle $\\theta$.\n\na. [10%] Using free body diagram, derive the equation of motion.\n\nb. [10%] Find natural frequency $\\omega_n$, critical damping $c_c$ and damping ratio $\\zeta$ in term of $m,k,c,l,a$ and $g$.\n\nc. [10%] For $m=1$ kg, $c=2$ Ns/m, $k=24$ N/m, $l=1$ m, $a=0.5$ m and $g=10$ m/s², calculate the values of $\\omega_n$, $\\zeta$ and damped natural frequency $\\omega_d$.\n\nd. [5%] Calculate the value of the logarithmic decrement $\\delta$.\n\ne. [5%] If the pendulum is released from initial position with $\\theta(0)=\\Theta_0=5°$, without initial velocity, calculate the fourth amplitude of oscillation $\\Theta_3$.",
    "figures": [
      {
        "src": "/exam-figures/gmd-2023-uts1-3.svg",
        "alt": "A pendulum of length l with mass m. Spring k at left and damper c at right attach at distance a below the pivot. The dashed pose indicates angular motion.",
        "page": 2
      }
    ]
  },
  "gmd-2023-uts2-1": {
    "original": "1. [35%] A single DOF vibration system consists of a mass $m=0.1$ kg hanging on a rigid massless bar with length $L=0.5$ meter. The bar is suspended by a damper with damping constant $c=0.2$ Ns/meter located at $0.25L$ below the hinge point, and a spring with stiffness of $k=0.8$ N/meter located at $0.50L$ below the hinge point. The system is excited by an external force $f(t)=F_0\\sin(\\omega t)$ working at a point at which the damper is attached. Assume that $\\theta(t)<0.1$ rad, thus $\\sin\\theta\\approx\\theta$.\n\na. [5%] Draw the free body diagram of the system.\n\nb. [10%] Derive the equation of motion of the system.\n\nc. [10%] Find steady-state solution of the equation, i.e. $\\theta(t)$.\n\nd. [5%] Please find resonance frequency $\\omega_{res}$, which is the excitation frequency which causes maximum amplitude of vibration.\n\ne. [5%] If the value of $F_0=10$ N and $\\omega=10$ rad/s, calculate the amplitude of resultant force acting on the wall, $F_T$, which is the amplitude of resultant force transmitted through the damper and the spring.",
    "figures": [
      {
        "src": "/exam-figures/gmd-2023-uts2-1.svg",
        "alt": "Hinged bar of length L, mass m at its end, damper c acting at L/4, spring k at L/2, and external force F₀ sin(ωt) applied at the damper connection.",
        "page": 1
      }
    ]
  },
  "gmd-2023-uts2-2": {
    "original": "2. [35%] A two DOF vibration system is depicted in Figure 2. It consists of a sliding mass $m$ and a rotating cylinder with mass moment of inertia $J_G=mR^2$. There are two linear springs with stiffness of $k$ and $2k$. Other than that, there is a torsional spring with stiffness of $k_T=kR^2$. It supports the cylinder.\n\na. [5%] Draw free body diagram of the system.\n\nb. [10%] Derive the equation of motion in form of matrix.\n\nc. [10%] Find natural frequencies of the system.\n\nd. [10%] Find mode shapes of the system, i.e. $X/\\Theta$.",
    "figures": [
      {
        "src": "/exam-figures/gmd-2023-uts2-2.svg",
        "alt": "Cylinder of radius R and inertia J_G has torsional spring k_T at its axis. A 2k spring couples it to a guided mass m, and a spring k connects the mass to the right wall. Coordinates θ and x(t) are shown.",
        "page": 2
      }
    ]
  },
  "gmd-2023-uts2-3": {
    "original": "3. [30%] Theoretical Questions\n\na. [10%] In a dynamic vibration isolation of a machine, how do we minimize transmissibility? What is the meaning of transmissibility?\n\nb. [10%] Explain the difference between an accelerometer and seismometer in term of frequency range design. Please distinguish the designs clearly.\n\nc. [10%] A two-DOF vibration system is analyzed based on two coordinates systems, which are $x_1$ and $x_2$. It yields natural frequency $f_{n1}=1$ Hz with mode shape $(x_1/x_2)_1=0.5$ and another natural frequency $f_{n2}=5$ Hz with mode shape $(x_1/x_2)_2=-1$. Are the natural frequencies and mode shapes the same if the system is analyzed using different coordinates systems $x_3$ and $x_4$? Elaborate your answer."
  },
  "gmd-2024-uts1-1": {
    "original": "1. [30%] A cylinder with a mass moment of inertia $J=1$ kg.m² is suspended by a spring ($k$) and a damper ($c$), as shown in the following figure. The cylinder has a radius of $r=0.3$ m.\nThe figure below shows the system's response after an initial condition is applied.\n\na. [7%] Draw the free body diagram of the system.\n\nb. [7%] Based on the response, calculate the damping ratio $\\zeta$ of the system.\n\nc. [8%] Determine the undamped natural frequency $\\omega_n$ and the damped natural frequency $\\omega_d$.\n\nd. [8%] Determine the values of the spring stiffness $k$ and damping constant $c$.",
    "figures": [
      {
        "src": "/exam-figures/gmd-2024-uts1-1-1.svg",
        "alt": "Cylinder rotates around a fixed axis, with spring k tangent at the top-left and damper c tangent at the bottom-right. Radius r, angle θ and inertia J are labeled.",
        "page": 1
      },
      {
        "src": "/exam-figures/gmd-2024-uts1-1-2.svg",
        "alt": "The source impulse response versus time from 0 to 6 s. Marked peaks: 0.126 rad at 0.23 s, 0.0461 rad at 1.23 s, and 0.0168 rad at 2.23 s.",
        "page": 1
      }
    ]
  },
  "gmd-2024-uts1-2": {
    "original": "2. [45%] A vertical beam is supported by a hinge at point O and is suspended by two springs and a damper, as illustrated in the accompanying figure. The beam has a mass of m, a mass moment of inertia of $J_G$ with respect to its center of gravity (point G), and a length of L. The value of $J_G$ is $\\frac1{12}mL^2$.\n\na. [10%] Draw the free body diagram of the system.\n\nb. [10%] Derive the equation of motion of the system in terms of m,c,k, and L.\n\nc. If m=3 kg, c=3 Ns/m, k=5 N/m, and L=4 m,\n\ni. [10%] Determine whether the system is stable or unstable after applying an initial condition. Provide a reason for your answer.\n\nii. [5%] Calculate the damping ratio of the system.\n\niii. [10%] If the initial conditions $\\theta(0)=0.1$ rad and $\\dot\\theta(0)=0$ rad/s, find the solution $\\theta(t)$.",
    "figures": [
      {
        "src": "/exam-figures/gmd-2024-uts1-2.svg",
        "alt": "Vertical beam of length L. The hinge O lies L/4 below its center of gravity G and L/4 above the bottom. Top connections are c at left and k at right; bottom spring is 2k at right.",
        "page": 2
      }
    ]
  },
  "gmd-2024-uts2-1": {
    "original": "1. Forced Vibration\nA carbody with a mass of m=1,500 kg travels on a road with a sinusoidal surface profile y(t). The road profile has an amplitude of 10 cm and a wavelength of λ=20 m. The carbody is equipped with a suspension system consisting of a spring (k) and a damper (c). The carbody travels at a constant speed of v=72 km/h.\n\na. [5%] Draw a free body diagram of the carbody.\n\nb. [10%] Derive the equation of motion of the carbody.\n\nc. [10%] If the damping coefficient c=0, calculate the maximum spring stiffness k required to ensure that the vertical vibration amplitude of the carbody is less than 1 cm.\n\nd. [10%] Calculate the static deflection (delta) of the spring. Is this value can be applied practically? Use a gravity constant of g=10 m/s².\n\ne. [5%] Calculate the critical speed of the carbody (in km/h) at which the vertical vibration amplitude is highest.",
    "figures": [
      {
        "src": "/exam-figures/gmd-2024-uts2-1.svg",
        "alt": "A carbody m moving right at v. A spring k and damper c connect it to a wheel on a sinusoidal road. x(t) and y(t) point upward; λ spans consecutive crests.",
        "page": 1
      }
    ]
  },
  "gmd-2024-uts2-2": {
    "original": "2. A 2-DoF Vibration System\nA mechanical system consists of a massless rigid rod and two masses, m and 2m. This system is suspended by two springs, each with a spring stiffness k, as shown in the figure below. This system undergoes vibrations with 2 degrees of freedom. Using coordinates y and θ as illustrated in the figure below, please answer the following questions.\n\na. [5%] Draw a free body diagram of the system.\n\nb. [10%] Derive the equations of motion of the system in matrix form.\n\nc. [10%] Determine the natural frequencies of the system, i.e., $\\omega_{n1}$ and $\\omega_{n2}$.\n\nd. [10%] Determine the mode shapes of the system, i.e., $Y/\\Theta$.",
    "pages": [
      1,
      2
    ],
    "figures": [
      {
        "src": "/exam-figures/gmd-2024-uts2-2.svg",
        "alt": "Two springs k at the ends of a massless rod on a common foundation. Mass m and 2m divide the rod into three segments of length ℓ. y is at the left end and θ is measured relative to the horizontal.",
        "page": 2
      }
    ]
  },
  "gmd-2024-uts2-3": {
    "original": "3. Practicum Questions\n\na. [10%] The following figure shows the results of proximity probe and vibration measurements.\n\ni. Estimate the rotational speed of the rotor.\n\nii. Estimate the phase angle of the vibration.\n\nb. [10%] Based on the unbalance case, draw a graph showing the relationship between the unbalance force and rotor speed. Also, draw a graph between vibration amplitude and rotor speed. Provide comments on both graphs based on your understanding.\n\nc. [5%] How do you determine the natural frequency of the system based on the practicum you did.",
    "figures": [
      {
        "src": "/exam-figures/gmd-2024-uts2-3.svg",
        "alt": "Proximity probe voltage and measured vibration acceleration versus time, with marked points at t = 0.18 s and 0.207 s in the upper plot, and t = 0.184 s, acceleration −11.8146 m/s² in the lower plot.",
        "page": 2
      }
    ]
  },
  "gmd-2024-uas-1": {
    "original": "1. [35%] 1-DoF Free Vibration\nA uniform beam with a mass m and length L is suspended by a hinge at point O, and connected to a damper c and a spring k, as shown in Figure 1. The center of gravity G of the beam is located at its midpoint. Figure 2 shows the system's response after an initial condition is applied to the beam. The given parameters are as follows:\n\n- $m=4$ kg\n- $L=1$ m\n- $a=20$ cm\n- $b=80$ cm\n- $d=1$ cm\n- $J_G=\\frac1{12}mL^2$\n\n\n\na. [10%] Draw a free body diagram of the beam.\n\nb. [10%] Derive the equation of motion of the beam.\n\nc. [5%] Based on the response, calculate the damping ratio ζ of the system.\n\nd. [5%] Calculate the spring stiffness, k.\n\ne. [5%] Calculate the damping constant, c.",
    "figures": [
      {
        "src": "/exam-figures/gmd-2024-uas-1-1.svg",
        "alt": "Uniform horizontal beam with hinge O inset by d. The damper c is at distance a from O, the spring k at distance b, and the center of gravity G is at midpoint.",
        "page": 1
      },
      {
        "src": "/exam-figures/gmd-2024-uas-1-2.svg",
        "alt": "Response amplitude in radians versus time from 0 to 5 s. Marked peaks: 0.0289305 rad at 1.01 s and 0.0144972 rad at 3.622 s.",
        "page": 1
      }
    ]
  },
  "gmd-2024-uas-2": {
    "original": "2. [30%] 1-DoF Forced Vibration\nA machine with a total mass M is suspended by two springs and a damper, as illustrated in Figure 3. The machine contains two rotating parts, each with an unbalanced mass m and radius r, rotating at a rotational speed n. The given parameters are as follows:\n\n- $M=100$ kg\n- $m=0.05$ kg\n- $r=0.3$ m\n- $n=900$ rpm\n- $k=4\\times10^5$ N/m\n- $c=1000$ Ns/m\n\n\n\na. [10%] Derive a free body diagram of the machine.\n\nb. [5%] Derive the equation of motion of the machine.\n\nc. [5%] Calculate the total centrifugal force and its direction.\n\nd. [5%] Calculate the vibration amplitude of the machine.\n\ne. [5%] Calculate the resultant force acting to the floor.",
    "figures": [
      {
        "src": "/exam-figures/gmd-2024-uas-2.svg",
        "alt": "Machine M supported by springs k/2 and a damper c. Two unbalanced masses m at radius r rotate in opposite senses with mirrored angular positions.",
        "page": 2
      }
    ]
  },
  "gmd-2024-uas-3": {
    "original": "3. [35%] 2-DoF Free Vibration\nA cantilever beam with a mass m, Young's modulus E, cross-sectional area A, and length L is divided into two segments, as depicted in Figure 4(a). Each segment is then divided into two-lumped mass connected by a spring, resulting in a cantilever beam modeled as a 2-degree-of-freedom (DoF) system, as shown in Figure 4(c). This modeling aims to determine the natural frequencies of the beam in the axial direction. Spring stiffness is given as $k=AE/(L/2)=2AE/L$. The given parameters are as follows:\n\n- $m=4$ kg\n- $E=207$ GPa\n- $A=10$ mm²\n- $L=1$ m\n\n\n\na. [10%] Draw a free body diagram of the system.\n\nb. [10%] Derive the equation of motion of the system in a matrix form.\n\nc. [10%] Calculate the natural frequencies of the system.\n\nd. [5%] Calculate the mode shapes of the system.",
    "figures": [
      {
        "src": "/exam-figures/gmd-2024-uas-3.svg",
        "alt": "Three models of the beam: two continuous segments of mass m/2; two springs with segment masses m/4 at their ends; then the fixed left support and two moving masses m/2 and m/4 connected by springs k.",
        "page": 3
      }
    ]
  }
};

export function withGmdOriginals2023_2024(problem: ProblemItem): ProblemItem {
  const original = originals[problem.id];
  const source = problem.sourceDetails;
  if (!original || !source) return problem;
  return {
    ...problem,
    examFigures: original.figures,
    sourceDetails: {
      ...source, pages: original.pages ?? source.pages,
      original: original.original, originalStatus: 'verified', originalFormat: 'markdown',
    },
  };
}
