import type { LessonTranslation } from '@tutor/core';
import { tex } from './helpers';

export const enMaterialsAndPractices: Record<string, Record<string, LessonTranslation>> = {
  'alpd-m1': {
    'alpd-study-guide': {
      title: 'Study guide and exam coverage map (2023 to 2025)',
      tags: ['guide', 'syllabus', 'exam coverage'],
      body: `Start with each chapter summary to review the main concepts of linear algebra and differential equations. If you are preparing for midterms or finals, open the **By exam** tab in the sidebar to choose a specific paper.

## Recommended study flow

1. **Understand matrix structure before computing.** Separate vector spaces, elementary row operations, determinants, eigenvalues, diagonalization, and quadratic forms.
2. **Classify the ODE first.** Distinguish first-order ODEs (separable, exact, integrating factor), constant-coefficient second-order ODEs (candidate solution, undetermined coefficients, variation of parameters, Laplace), and first-order ODE systems.
3. **Follow the worked steps actively.** Answer each decision checkpoint before revealing the rationale or final step.
4. **Practice across three tiers.** Start with analytical MCQs, spot errors in guided tasks, then write structured essays against a 100% rubric.

## How to write your answer

Answer each subpart and show the calculations or proof that support your answer. State the method and relevant mathematical conditions, such as the domain or initial conditions. Give the final result, then check it in a suitable way, such as substitution into the original equation.

## Exam coverage (2023 to 2025)

This package covers 15 selected problems from the current **WF2102 Linear Algebra and Differential Equations** syllabus. Problems from equivalent **2019 Curriculum** courses are limited to **2023 onward** and explicitly labeled with their original course name. The archives may contain other relevant problems or subparts that this package does not yet cover.

| Course | Curriculum | Exam | Included Problems (Syllabus-Matched) |
| --- | --- | --- | --- |
| **WF2102 Linear Algebra and Differential Equations** | 2024 to 2026 | Midterm 2024 (7 Nov 2024) | No. 1 (ERO, LU, Determinant), No. 2 (Quadratic Form, Eigen, Diagonalization), No. 3 ($s$-Parameterized Linear System & Cramer), No. 4 (Linear Independence & Basis) |
| **WF2102 Linear Algebra and Differential Equations** | 2024 to 2026 | Final 2025 (19 Dec 2025) | No. 1 (Integrating Factor, Undetermined Coefficients, Variation of Parameters), No. 2 (Laplace & Candidate Solution), No. 3 ($e^{At}$ via Diagonalization), No. 4 (First-Order System Conversion, Fundamental Matrix, Total Solution) |
| **MS2102 Basic Engineering Analysis** | 2019 Curriculum | Midterm 2023 (19 Oct 2023) | No. 1 (Gaussian Elimination / Stress Linear System) |
| **MS2102 Basic Engineering Analysis** | 2019 Curriculum | Final 2023 (6 Dec 2023) | No. 1 (Repeated-Root Second-Order ODE), No. 2 (Piecewise Laplace Transform & First-Order ODE) |
| **MS2202 System Dynamics** | 2019 Curriculum | Midterm 1 2024 (3 Apr 2024) | No. 2 (Nonhomogeneous Second-Order ODE), No. 3 (Transfer Function & Laplace Step Response) |
| **MS2202 System Dynamics** | 2019 Curriculum | Midterm 2 2024 (22 Apr 2024) | No. 5 (State-Space Representation / First-Order ODE System) |
| **MS2202 System Dynamics** | 2019 Curriculum | Final 2024 (10 Jun 2024) | No. 2 (Laplace Transform, State Space, & Step Response) |

> **Scope note:** Out-of-syllabus topics from 2019 Curriculum papers (vector calculus, complex numbers, Fourier series, PDEs, linearization, curve fitting, Bode plots, and numerical bisection/Euler methods) are excluded. The 2024 Midterm photo prints the header \`WF2101\`, while the official Drive folder uses \`WF2102\`.

## Primary source links

- [WF2102: Exam Archive](https://drive.google.com/drive/folders/1a4QZNwvjdktCG4e939fwAw_V6N3PFeKO)
- [WF2102: Reference E-book (Kreyszig 10th Ed.)](https://drive.google.com/drive/folders/1okUFeNlYo4ilKbkDeGeGOn6tKx_9uWAk)
- [MS2102 Basic Engineering Analysis (2019 Curriculum): Lecture Slides](https://drive.google.com/drive/folders/1hr5qmQNb9QSulmxAY-MOQkYnq5DOh4c2)
- [MS2102 Basic Engineering Analysis (2019 Curriculum): 2023 Exams](https://drive.google.com/drive/folders/1CRpQLCy_hDJhMX8eR4i28RMO1JB3oeA1)
- [MS2202 System Dynamics (2019 Curriculum): 2024 Exams](https://drive.google.com/drive/folders/12iKJIwz_YRckko87kJ6Ikq_jI-jV1db6)
- [MS2201 Numerical Analysis (2019 Curriculum): Exam Archive](https://drive.google.com/drive/folders/1gBJ_PR10SvogwaYe1aJ375Wwrhgf7Nl9)
- [MS2201 Numerical Analysis (2019 Curriculum): Linear Algebra Slides](https://drive.google.com/drive/folders/1Rx0OnwBacff58ruzj9yLdk_Ucva-J2Wj)`,
      checkpoints: [
        'I understand the 8-module syllabus map of WF2102 Linear Algebra and Differential Equations.',
        'I can distinguish WF2102 (2024 to 2026) exams from 2019 Curriculum equivalent exams.',
        'I can switch smoothly between Indonesian and English while studying.',
      ],
    },
    'alpd-m1-material': {
      title: 'Linear spaces, linear transformations, and matrix representations',
      tags: ['linear space', 'linear independence', 'basis', 'linear transformation', 'matrix'],
      examHook: {
        prompt:
          'In WF2102 Midterm 2024 No. 4, you are given three vectors in $\\mathbb{R}^3$ and asked to prove whether they are linearly independent and find a basis. How do you verify this systematically without guessing?',
        targetOutcome:
          'You can test linear independence, determine a basis and dimension of a subspace, and represent linear transformations as matrices.',
      },
      keyFormula: {
        label: 'Linear independence & linear transformation conditions',
        note: 'A vector set is linearly independent if only the trivial combination produces the zero vector. Every linear map $T: \\mathbb{R}^n \\to \\mathbb{R}^m$ acts as $T(\\mathbf{x}) = A\\mathbf{x}$.',
      },
      body: tex`Picture force or displacement arrows in 3D space ($\mathbb{R}^3$). You can add any two arrows (head-to-tail) or stretch and flip an arrow by a real scalar, and the result always stays inside the same space. Any collection of objects that behaves this way, closed under addition and scalar multiplication while satisfying the eight basic axioms, is called a **real vector space (linear space)** $V$. Beyond $\mathbb{R}^3$, polynomial spaces and the solution space of a homogeneous linear ODE share this exact structure.

A set $\{\mathbf{v}_1,\dots,\mathbf{v}_k\}$ is a **basis** for subspace $W$ if it is **linearly independent** (no redundant vector can be built from the others) and **spans** $W$. The number of basis vectors is the **dimension** ($\dim W$), equal to the **rank** of the spanning matrix.

### Summary of matrix operations and linear transformations

| Concept | Matrix Form / Condition | Geometric or Algebraic Meaning |
| --- | --- | --- |
| Matrix multiplication | $C = AB$, size $(m\times p)(p\times n) \to (m\times n)$ | Composition of linear maps; generally $AB \neq BA$ |
| Transpose & symmetry | $(AB)^T = B^T A^T$; symmetric if $A^T = A$ | Real symmetric matrices always have real eigenvalues |
| 2D rotation by $\theta$ | $R(\theta)=\begin{bmatrix}\cos\theta & -\sin\theta\\ \sin\theta & \cos\theta\end{bmatrix}$ | Rotates vectors counterclockwise while preserving length |
| Basis & rank | Number of pivot columns in row-echelon form | Gives column-space dimension and independence |

References: [MS2102 Ch. 3 Linear Algebra and Matrices, pp. 2 to 11, 18, 49 to 50](https://drive.google.com/file/d/1t5g_1PViU8FrE-HwGZ5zD_-oVPfWXQDt/view).`,
      microUnits: [
        {
          id: 'alpd-m1-u1',
          title: 'Testing linear independence via matrices and rank',
          intuition:
            'Instead of guessing whether one vector is a combination of others, stack the vectors as columns of a matrix and reduce it with elementary row operations.',
          formal: tex`For $\mathbf{v}_1,\dots,\mathbf{v}_k \in \mathbb{R}^n$, form $V = [\mathbf{v}_1\;\dots\;\mathbf{v}_k]$. The set is linearly independent iff $\operatorname{rank}(V) = k$. For square $k=n$, this is equivalent to $\det(V) \neq 0$.`,
          validityBounds: 'Whenever $k > n$, the vectors are automatically linearly dependent without computing a determinant.',
          decisionCheck: {
            prompt: 'Three vectors in $\\mathbb{R}^3$ form the columns of a $3\\times 3$ matrix $V$. After ERO, one zero row appears. What follows?',
            explanation: 'A zero row implies $\\operatorname{rank}(V) \\le 2 < 3$, so the vectors are linearly dependent and the pivot columns form a basis.',
            options: [
              { id: 'a', label: 'The three vectors are linearly dependent and their span has dimension at most 2.', feedback: 'Correct. A zero row means rank < 3, giving a non-trivial solution to $V\\mathbf{c}=\\mathbf{0}$.' },
              { id: 'b', label: 'They are linearly independent because 3 vectors match the dimension of $\\mathbb{R}^3$.', feedback: 'Matching the dimension count is not enough if one vector lies in the span of the others.' },
              { id: 'c', label: 'No basis exists for the span of these vectors.', feedback: 'Every nonzero subspace still has a basis given by the original pivot columns.' },
            ],
          },
        },
        {
          id: 'alpd-m1-u2',
          title: 'Linear transformations and their standard matrices',
          intuition: 'A linear map preserves linear combinations and maps zero to zero. A line can map to a line or collapse to a point. Knowing where the standard basis vectors land determines the entire map.',
          formal: tex`If $T: \mathbb{R}^n \to \mathbb{R}^m$ is linear, then $T(\mathbf{0}) = \mathbf{0}$ and column $j$ of its matrix $A$ is $T(\mathbf{e}_j)$: $$A = \begin{bmatrix} T(\mathbf{e}_1) & T(\mathbf{e}_2) & \dots & T(\mathbf{e}_n) \end{bmatrix}.$$`,
          validityBounds: 'A translation $T(\\mathbf{x}) = \\mathbf{x} + \\mathbf{b}$ with $\\mathbf{b} \\neq \\mathbf{0}$ is affine, not linear, because $T(\\mathbf{0}) \\neq \\mathbf{0}$.',
          decisionCheck: {
            prompt: 'Which mapping $T: \\mathbb{R}^2 \\to \\mathbb{R}^2$ is a linear transformation?',
            explanation: 'A linear transformation contains only first-degree linear combinations with zero constant offset.',
            options: [
              { id: 'a', label: '$T(x_1, x_2) = (2x_1 - x_2,\\; 3x_1 + 4x_2)$', feedback: 'Correct. It has the form $A\\mathbf{x}$, so it preserves addition and scalar multiplication and maps $(0,0)$ to $(0,0)$.' },
              { id: 'b', label: '$T(x_1, x_2) = (x_1 + 1,\\; x_2)$', feedback: 'Not linear because $T(0,0) = (1,0) \\neq (0,0)$.' },
              { id: 'c', label: '$T(x_1, x_2) = (x_1^2,\\; x_2)$', feedback: 'The quadratic term violates $T(\\alpha\\mathbf{x}) = \\alpha T(\\mathbf{x})$.' },
            ],
          },
        },
      ],
      derivations: [
        {
          id: 'alpd-m1-d1',
          title: 'How to extract a basis from a linearly dependent set',
          content: tex`1. Place the vectors as **columns** of matrix $V$.
2. Apply Elementary Row Operations to reach RREF.
3. Identify the pivot column indices.
4. Select the **original vectors** in those pivot columns as a basis for the column space.`,
        },
      ],
      checkpoints: [
        'I can test linear independence using ERO or determinants.',
        'I can find a basis and dimension for the span of dependent vectors.',
        'I can build the matrix representation of a linear transformation.',
      ],
    },
    'alpd-m1-practice': {
      title: '3-tier practice: linear spaces, basis, and linear transformations',
      tags: ['linear space', 'linear independence', 'basis', 'linear transformation'],
      intro: 'Test your ability to verify linear independence, diagnose basis errors, and form transformation matrices.',
      questions: [
        {
          id: 'alpd-m1-p1',
          prompt: 'Four nonzero vectors live in $\\mathbb{R}^3$. Without seeing their entries, which statement is guaranteed true?',
          explanation: 'Having $k = 4 > 3 = n$ guarantees free variables in $V\\mathbf{c}=\\mathbf{0}$, hence linear dependence.',
          options: [
            { id: 'a', label: 'The four vectors must be linearly dependent.', feedback: 'Correct. At most 3 vectors can be linearly independent in $\\mathbb{R}^3$.' },
            { id: 'b', label: 'They must span all of $\\mathbb{R}^3$.', feedback: 'Not necessarily; all four could lie on a single plane or line.' },
            { id: 'c', label: 'At least one vector must be the zero vector.', feedback: 'Linear dependence does not require any vector to be zero.' },
          ],
        },
        {
          id: 'alpd-m1-p2',
          prompt: 'A linear map $T:\\mathbb{R}^2\\to\\mathbb{R}^2$ sends $\\mathbf{e}_1$ to $(2,5)^T$ and $\\mathbf{e}_2$ to $(-1,3)^T$. What is $T(1, -2)^T$?',
          explanation: '$A = \\begin{bmatrix}2 & -1\\\\ 5 & 3\\end{bmatrix}$, so $A\\begin{bmatrix}1\\\\ -2\\end{bmatrix} = \\begin{bmatrix}4\\\\ -1\\end{bmatrix}$.',
          options: [
            { id: 'a', label: '$(4, -1)^T$', feedback: 'Correct. $1(2,5)^T - 2(-1,3)^T = (4, -1)^T$.' },
            { id: 'b', label: '$(0, 11)^T$', feedback: 'Sign error on the second component.' },
            { id: 'c', label: '$(-8, 7)^T$', feedback: 'Matrix rows and columns were transposed.' },
          ],
        },
      ],
      guidedTasks: [
        {
          id: 'alpd-m1-g1',
          title: 'Spot the error when reading a basis from RREF',
          prompt: 'Inspect a student solution finding a basis for the column space of $V = [\\mathbf{v}_1\\;\\mathbf{v}_2\\;\\mathbf{v}_3]$.',
          workSample: tex`After ERO on $V = \begin{bmatrix}6 & 1 & 5\\ -2 & 0 & -1\\ 4 & -2 & -2\end{bmatrix}$, the RREF is $R = \begin{bmatrix}1 & 0 & 1/2\\ 0 & 1 & 2\\ 0 & 0 & 0\end{bmatrix}$. The student concludes that $(1,0,0)^T$ and $(0,1,0)^T$ form a basis of the column space of $V$.`,
          question: {
            prompt: 'Where is the flaw in the student conclusion?',
            explanation: 'Row operations preserve column dependencies but alter the column space itself; always pick the original pivot columns of $V$.',
            options: [
              { id: 'a', label: 'ERO changes the column space, so the basis must come from the pivot columns of the **original** matrix $V$, not $R$.', feedback: 'Correct. Take $(6,-2,4)^T$ and $(1,0,-2)^T$ from $V$.' },
              { id: 'b', label: 'The student should have selected column 3 of $R$.', feedback: 'Column 3 is a non-pivot column and depends on columns 1 and 2.' },
            ],
          },
        },
      ],
      essayTasks: [
        {
          id: 'alpd-m1-e1',
          title: 'Prove linear dependence and find a basis',
          prompt: tex`Given $S = \{(2, -1, 3), (4, -2, 6), (1, 1, 0)\}$ in $\mathbb{R}^3$, determine whether $S$ is linearly independent or dependent, and give a basis and dimension for $\operatorname{span}(S)$.`,
          sections: ['Matrix Setup', 'Row Reduction (ERO)', 'Independence Conclusion', 'Basis & Dimension'],
          hints: [
            'Place the three vectors as columns of a $3\\times 3$ matrix and reduce to echelon form.',
            'Notice the direct multiple relation between the first two vectors.',
            'Count pivot columns for dimension and select the original pivot vectors for the basis.',
          ],
          rubric: [
            { id: 'r1', label: 'Homogeneous equation / matrix setup', fullCredit: 'Writes $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + c_3\\mathbf{v}_3 = \\mathbf{0}$ or column matrix accurately.' },
            { id: 'r2', label: 'Rank or basis independence proof', fullCredit: 'Shows rank 2 by ERO, or proves two selected vectors are independent and span the original set.' },
            { id: 'r3', label: 'Conclusion, basis, and dimension', fullCredit: 'Concludes dependent ($\\mathbf{v}_2=2\\mathbf{v}_1$), dimension 2, and basis $\\{(2,-1,3),(1,1,0)\\}$ or any equivalent basis.', commonPartialError: 'Taking RREF columns as column-space basis.' },
          ],
          verifiedOutline: tex`Columns 1 and 3 are pivots, $\mathbf{v}_2 = 2\mathbf{v}_1$, so $S$ is **linearly dependent**, $\dim = 2$, and a valid basis is $\{(2,-1,3), (1,1,0)\}$.`,
        },
      ],
    },
  },

  'alpd-m2': {
    'alpd-m2-material': {
      title: 'Systems of linear equations: ERO, inverse, Cramer’s Rule, and LU decomposition',
      tags: ['linear system', 'ERO', 'Gaussian elimination', 'matrix inverse', 'Cramer', 'LU decomposition'],
      examHook: {
        prompt: 'WF2102 Midterm 2024 No. 1 asks you to solve the same linear system via ERO and LU decomposition, then read its determinant from the ERO steps. How do these four methods connect without redundant work?',
        targetOutcome: 'You can rearrange any linear system into $A\\mathbf{x}=\\mathbf{b}$ and solve it via ERO, matrix inverse, Cramer’s Rule, or LU decomposition.',
      },
      keyFormula: {
        label: 'Standard matrix form and LU factorization',
        note: 'Always move all variable terms to the left-hand side and constants to the right-hand side before forming $A$ and $\\mathbf{b}$.',
      },
      body: tex`Before computing an answer, we check whether $A\mathbf{x}=\mathbf{b}$ has a solution. Compare the coefficient-matrix rank with the augmented-matrix rank. For $n$ unknowns, there are three cases:

- **Unique solution:** $\operatorname{rank}(A)=\operatorname{rank}([A\mid\mathbf{b}])=n$.
- **Infinitely many solutions:** the ranks match and are smaller than $n$.
- **No solution:** $\operatorname{rank}(A)<\operatorname{rank}([A\mid\mathbf{b}])$. A row requires zero to equal a nonzero number.

### Comparing the four linear-system methods

| Method | Key Requirement | Practical Advantage |
| --- | --- | --- |
| **ERO / Gaussian Elimination** | Works for any $m\times n$ system | Detects consistency, rank, and yields $U$ directly |
| **Matrix Inverse ($\mathbf{x}=A^{-1}\mathbf{b}$)** | Square $A$, $\det(A)\neq 0$ | Compact closed form for small $2\times 2$ or $3\times 3$ systems |
| **Cramer’s Rule ($x_j=\det(A_j)/\det(A)$)** | Square $A$, $\det(A)\neq 0$ | Ideal for symbolic $s$-parameterized systems (Laplace domain) |
| **LU Decomposition ($A=LU$)** | No row swaps (or $PA=LU$ with pivoting) | Elimination multipliers populate $L$ directly; fast when $\mathbf{b}$ changes |

References: [MS2102 Ch. 3 Linear Algebra and Matrices, pp. 12 to 23, 29 to 35](https://drive.google.com/file/d/1t5g_1PViU8FrE-HwGZ5zD_-oVPfWXQDt/view); [MS2201 Algebraic Equation and Matrix, pp. 3 to 12](https://drive.google.com/file/d/1ett5MlMqUNJr_6JzUfO19QpF03r0Q0xl/view).`,
      microUnits: [
        {
          id: 'alpd-m2-u1',
          title: 'Reading Doolittle LU multipliers directly from ERO',
          intuition: 'Every elimination multiplier $m_{ij} = a_{ij}/a_{jj}$ used in $R_i \\leftarrow R_i - m_{ij}R_j$ becomes entry $(i,j)$ of the lower-triangular matrix $L$.',
          formal: tex`If $A$ reduces to upper-triangular $U$ without row swaps via $R_i \leftarrow R_i - \ell_{ij}R_j$, then $A = LU$ with unit diagonal in $L$.`,
          validityBounds: 'If a pivot is zero, row pivoting is required, giving $PA = LU$.',
          decisionCheck: {
            prompt: 'During Gaussian elimination, you perform $R_2 \\leftarrow R_2 - \\frac{1}{2}R_1$. What is $\\ell_{21}$ in Doolittle $L$?',
            explanation: 'Subtracting $\\ell_{21}R_1$ places $+\\ell_{21}$ in $L$ so that $LU$ reconstructs $A$.',
            options: [
              { id: 'a', label: '$\\ell_{21} = +\\frac{1}{2}$', feedback: 'Correct.' },
              { id: 'b', label: '$\\ell_{21} = -\\frac{1}{2}$', feedback: 'Sign inverted; $L$ stores the positive multiplier subtracted during elimination.' },
              { id: 'c', label: '$\\ell_{21} = 2$', feedback: 'Inverted ratio; divide target entry by pivot.' },
            ],
          },
        },
        {
          id: 'alpd-m2-u2',
          title: 'Choosing Cramer’s Rule vs Gaussian Elimination',
          intuition: 'Cramer’s Rule is slow for large numerical systems ($n\\ge 4$) but clean and fast for $2\\times 2$ symbolic systems in Laplace parameter $s$.',
          formal: tex`For $A\mathbf{x}=\mathbf{b}$ with $\det(A)\neq 0$, $x_j = \det(A_j)/\det(A)$, where column $j$ of $A$ is replaced by $\mathbf{b}$.`,
          validityBounds: 'If $\\det(A)=0$, switch to ERO to distinguish no solution from infinitely many solutions.',
          decisionCheck: {
            prompt: 'You need only $X_2(s)/F_1(s)$ from a $2\\times 2$ symbolic system with $F_2=0$. Which method is cleanest?',
            explanation: 'Cramer computes $X_2 = \\det(A_2)/\\det(A)$ directly with two $2\\times 2$ determinants.',
            options: [
              { id: 'a', label: 'Cramer’s Rule for $X_2$ directly without solving for $X_1$.', feedback: 'Correct.' },
              { id: 'b', label: 'Full Gauss-Jordan inversion over rational functions of $s$.', feedback: 'Unnecessarily long and error-prone.' },
              { id: 'c', label: 'LU decomposition with forward and backward substitution.', feedback: 'More algebraic work than two $2\\times 2$ determinants.' },
            ],
          },
        },
      ],
      derivations: [
        {
          id: 'alpd-m2-d1',
          title: '2x2 inverse formula and adjugate method',
          content: tex`For $A = \begin{bmatrix}a & b\\ c & d\end{bmatrix}$ with $ad-bc\neq 0$, $A^{-1} = \frac{1}{ad-bc}\begin{bmatrix}d & -b\\ -c & a\end{bmatrix}$. In general, $A^{-1} = \frac{1}{\det(A)}C^T$.`,
        },
      ],
      checkpoints: [
        'I collect all variable terms on the left before building the coefficient matrix.',
        'I can construct both LU factors directly from row-operation multipliers.',
        'I can apply Cramer’s Rule to systems with a symbolic parameter.',
      ],
    },
    'alpd-m2-practice': {
      title: '3-tier practice: ERO, inverse, Cramer’s Rule, and LU decomposition',
      tags: ['linear system', 'ERO', 'LU decomposition', 'Cramer', 'inverse'],
      intro: 'Practice standardizing coefficient matrices, reading LU multipliers, and checking solutions.',
      questions: [
        {
          id: 'alpd-m2-p1',
          prompt: 'Given $2x_1 - 3x_2 = 5 - x_1$ and $x_1 + 4x_2 = 2 + 2x_2$, what is $A$ in $A\\mathbf{x}=\\mathbf{b}$?',
          explanation: 'Moving $-x_1$ and $2x_2$ to the LHS gives $3x_1 - 3x_2 = 5$ and $x_1 + 2x_2 = 2$.',
          options: [
            { id: 'a', label: '$\\begin{bmatrix}3 & -3\\\\ 1 & 2\\end{bmatrix}$', feedback: 'Correct.' },
            { id: 'b', label: '$\\begin{bmatrix}2 & -3\\\\ 1 & 4\\end{bmatrix}$', feedback: 'RHS variables were not moved to the LHS.' },
            { id: 'c', label: '$\\begin{bmatrix}1 & -3\\\\ 1 & 6\\end{bmatrix}$', feedback: 'Sign error when moving terms across the equals sign.' },
          ],
        },
        {
          id: 'alpd-m2-p2',
          prompt: 'After factoring $A = LU$, which substitution step comes first?',
          explanation: 'Setting $\\mathbf{y}=U\\mathbf{x}$ turns $LU\\mathbf{x}=\\mathbf{b}$ into forward substitution $L\\mathbf{y}=\\mathbf{b}$ followed by backward substitution $U\\mathbf{x}=\\mathbf{y}$.',
          options: [
            { id: 'a', label: 'Forward substitution on $L\\mathbf{y}=\\mathbf{b}$, then backward substitution on $U\\mathbf{x}=\\mathbf{y}$.', feedback: 'Correct.' },
            { id: 'b', label: 'Backward substitution on $U\\mathbf{y}=\\mathbf{b}$, then forward substitution on $L\\mathbf{x}=\\mathbf{y}$.', feedback: 'Matrix order reversed.' },
          ],
        },
      ],
      guidedTasks: [
        {
          id: 'alpd-m2-g1',
          title: 'Complete the LU bridge from ERO steps',
          prompt: 'Matrix $A$ is reduced using $R_2 \\leftarrow R_2 - \\frac{1}{2}R_1$, $R_3 \\leftarrow R_3 - \\frac{1}{4}R_1$, and $R_3 \\leftarrow R_3 + \\frac{7}{2}R_2$.',
          workSample: tex`$$L = \begin{bmatrix}1 & 0 & 0\\ \frac{1}{2} & 1 & 0\\ \frac{1}{4} & \boxed{?} & 1\end{bmatrix}$$`,
          question: {
            prompt: 'Which value belongs in entry $\\ell_{32}$?',
            explanation: '$R_3 + \\frac{7}{2}R_2 = R_3 - (-\\frac{7}{2})R_2$, so $\\ell_{32} = -\\frac{7}{2}$.',
            options: [
              { id: 'a', label: '$-\\frac{7}{2}$', feedback: 'Correct.' },
              { id: 'b', label: '$+\\frac{7}{2}$', feedback: 'Sign error; $LU$ would give $-5$ instead of $+2$ at entry $(3,2)$.' },
            ],
          },
        },
      ],
      essayTasks: [
        {
          id: 'alpd-m2-e1',
          title: 'Solve a 3x3 linear system via Doolittle LU',
          prompt: tex`Use Doolittle LU decomposition to solve $2x_1 + x_2 + x_3 = 5$, $4x_1 + 3x_2 + 3x_3 = 13$, and $-2x_1 + x_2 + 2x_3 = 4$, and verify by back-substitution.`,
          sections: ['Coefficient matrix and right-hand side', 'LU Factorization', 'Forward substitution', 'Backward substitution and check'],
          hints: [
            'Eliminate column 1 ($\\ell_{21}=2, \\ell_{31}=-1$), then column 2 ($\\ell_{32}=2$).',
            'Check $LU = A$ before solving $L\\mathbf{y} = \\mathbf{b}$.',
            'Solve $U\\mathbf{x} = \\mathbf{y}$ from $x_3$ up to $x_1$.',
          ],
          rubric: [
            { id: 'r1', label: 'Correct L and U factors', fullCredit: 'Obtains $L$ and $U$ satisfying $LU = A$.' },
            { id: 'r2', label: 'Forward substitution', fullCredit: 'Finds $\\mathbf{y} = [5, 3, 3]^T$.' },
            { id: 'r3', label: 'Backward substitution and check', fullCredit: 'Finds $x_3=3, x_2=0, x_1=1$ and verifies all 3 equations.' },
          ],
          verifiedOutline: tex`$L = \begin{bmatrix}1&0&0\\ 2&1&0\\ -1&2&1\end{bmatrix}$, $U = \begin{bmatrix}2&1&1\\ 0&1&1\\ 0&0&1\end{bmatrix}$, $\mathbf{y}=[5,3,3]^T$, $\mathbf{x}=[1,0,3]^T$.`,
        },
      ],
    },
  },

  'alpd-m3': {
    'alpd-m3-material': {
      title: 'Determinant function: cofactor expansion and row-reduction properties',
      tags: ['determinant', 'cofactor', 'minor', 'row reduction', 'singularity'],
      examHook: {
        prompt: 'WF2102 Midterm 2024 No. 1(c) asks for the determinant directly from the ERO steps in part (a). How does each row operation affect $\\det(A)$?',
        targetOutcome: 'You can compute determinants via cofactor expansion or row reduction while tracking row-operation effects accurately.',
      },
      keyFormula: {
        label: 'Cofactor expansion & triangular determinant',
        note: 'Defined only for square $n\\times n$ matrices; $\\det(A)\\neq 0$ indicates $A$ is nonsingular (invertible).',
      },
      body: tex`The determinant maps a square matrix $A \in \mathbb{R}^{n\times n}$ to a scalar measuring signed volume scaling. If $\det(A) = 0$, the matrix is **singular** and has no inverse.

### Effect of Elementary Row Operations on $\det(A)$

| Row Operation | Effect on Determinant | Audit Note |
| --- | --- | --- |
| Swap two rows ($R_i \leftrightarrow R_j$) | $\det(A_{\text{new}}) = -\det(A)$ | Count $p$ swaps: factor $(-1)^p$ |
| Scale a row by $k \neq 0$ | $\det(A_{\text{new}}) = k\,\det(A)$ | Divide final $\det(U)$ by $k$ to recover $\det(A)$ |
| Add a multiple of another row | $\det(A_{\text{new}}) = \det(A)$ | **Leaves determinant unchanged** |

Key identities: $\det(AB) = \det(A)\det(B)$, $\det(A^T) = \det(A)$, and $\det(A^{-1}) = 1/\det(A)$.

References: [MS2102 Ch. 3 Linear Algebra and Matrices, pp. 24 to 28](https://drive.google.com/file/d/1t5g_1PViU8FrE-HwGZ5zD_-oVPfWXQDt/view).`,
      microUnits: [
        {
          id: 'alpd-m3-u1',
          title: 'Extracting the determinant from ERO steps',
          intuition: 'If you reduce $A$ to upper-triangular $U$ using only row replacements ($R_i \\leftarrow R_i + cR_j$), then $\\det(A)$ equals the product of the diagonal entries of $U$.',
          formal: tex`With $p$ row swaps and row scalings $k_1,\dots,k_r$, $$\det(A) = \frac{(-1)^p}{k_1\cdots k_r}\prod_{i=1}^{n} u_{ii}.$$`,
          validityBounds: 'Watch the direction of row scaling: dividing a row by $4$ shrinks the determinant by $4$, so multiply back by $4$ at the end.',
          decisionCheck: {
            prompt: 'A $3\\times 3$ matrix $A$ reduces to $U$ via 1 row swap, 1 scaling $R_1 \\leftarrow \\frac{1}{4}R_1$, and row replacements. If $\\det(U)=5$, what is $\\det(A)$?',
            explanation: '$\\det(U) = (-1)(1/4)\\det(A) = 5 \\implies \\det(A) = -20$.',
            options: [
              { id: 'a', label: '$-20$', feedback: 'Correct.' },
              { id: 'b', label: '$+20$', feedback: 'Forgot the sign flip from one row swap.' },
              { id: 'c', label: '$-\\frac{5}{4}$', feedback: 'Scaling factor applied in the wrong direction.' },
            ],
          },
        },
      ],
      derivations: [
        {
          id: 'alpd-m3-d1',
          title: 'Choosing the best row/column for cofactor expansion',
          content: tex`Always expand along the row or column containing the **most zeros**, following the checkerboard sign pattern $(-1)^{i+j}$.`,
        },
      ],
      checkpoints: [
        'I can compute determinants using cofactor expansion and row reduction.',
        'I track row swaps and scaling factors when computing a determinant.',
      ],
    },
    'alpd-m3-practice': {
      title: '3-tier practice: determinants, row properties, and singularity',
      tags: ['determinant', 'cofactor', 'determinant properties'],
      intro: 'Sharpen your command of determinant identities and sign tracking.',
      questions: [
        {
          id: 'alpd-m3-p1',
          prompt: 'If a $3\\times 3$ matrix $A$ has $\\det(A) = 4$, what is $\\det(2A)$?',
          explanation: '$\\det(kA) = k^n\\det(A) = 2^3(4) = 32$.',
          options: [
            { id: 'a', label: '$32$', feedback: 'Correct.' },
            { id: 'b', label: '$8$', feedback: 'Used $2\\det(A)$ instead of $2^3\\det(A)$.' },
            { id: 'c', label: '$16$', feedback: 'Exponent equals matrix dimension $n = 3$, not $2$.' },
          ],
        },
        {
          id: 'alpd-m3-p2',
          prompt: 'Which real value of $s$ makes $M(s) = \\begin{bmatrix}s+2 & 2s\\\\ s^2-4 & -6\\end{bmatrix}$ singular?',
          explanation: '$\\det(M) = -2(s+2)(s^2-2s+3) = 0$ has only one real root $s = -2$.',
          options: [
            { id: 'a', label: '$s = -2$ (only real root)', feedback: 'Correct.' },
            { id: 'b', label: '$s = 2$ and $s = -2$', feedback: 'At $s = 2$, $\\det(M) = -24 \\neq 0$.' },
          ],
        },
      ],
      guidedTasks: [
        {
          id: 'alpd-m3-g1',
          title: 'Audit a cofactor sign error',
          prompt: 'Check the cofactor expansion along row 2 of $A = \\begin{bmatrix}1&2&3\\\\ 0&4&0\\\\ 5&1&2\\end{bmatrix}$.',
          workSample: tex`Student writes $\det(A) = -4\det\begin{bmatrix}1&3\\ 5&2\end{bmatrix} = -4(-13) = +52$.`,
          question: {
            prompt: 'Is this calculation correct?',
            explanation: 'Position $(2,2)$ carries $(-1)^{2+2} = +1$, so $\\det(A) = +4(-13) = -52$.',
            options: [
              { id: 'a', label: 'Wrong sign: position $(2,2)$ has sign $(-1)^{2+2}=+1$, giving $\\det(A)=-52$.', feedback: 'Correct.' },
              { id: 'b', label: 'Correct, because row 2 always has a minus sign.', feedback: 'Row 2 signs alternate $(-, +, -)$.' },
            ],
          },
        },
      ],
      essayTasks: [
        {
          id: 'alpd-m3-e1',
          title: 'Compute a 3x3 determinant via ERO and cofactor expansion',
          prompt: tex`Compute $\det(A)$ for $A = \begin{bmatrix}2&-1&0\\ 4&1&3\\ -2&5&1\end{bmatrix}$ using (a) row reduction to $U$ and (b) cofactor expansion along row 1.`,
          sections: ['Row Reduction (ERO)', 'Diagonal Product of U', 'Cofactor Expansion', 'Cross-Check'],
          hints: [
            'Apply $R_2 \\leftarrow R_2 - 2R_1$ and $R_3 \\leftarrow R_3 + R_1$ (no determinant change).',
            'Eliminate entry $(3,2)$ via $R_3 \\leftarrow R_3 - \\frac{4}{3}R_2$.',
            'Verify both methods yield $-18$.',
          ],
          rubric: [
            { id: 'r1', label: 'ERO steps and property tracking', fullCredit: 'Reduces cleanly to $U$ with diagonal $(2, 3, -3)$.' },
            { id: 'r2', label: 'Row-1 cofactor expansion', fullCredit: 'Computes $2(1-15) + 1(4+6) = -18$.' },
            { id: 'r3', label: 'Consistency verification', fullCredit: 'Confirms both methods yield $-18$.' },
          ],
          verifiedOutline: tex`Both ERO ($2\cdot 3\cdot(-3) = -18$) and row-1 cofactor expansion ($-28 + 10 = -18$) give $\det(A) = -18$.`,
        },
      ],
    },
  },

  'alpd-m4': {
    'alpd-m4-material': {
      title: 'Eigenvalue problems: characteristic equation, eigenvalues, and eigenvectors',
      tags: ['eigenvalue', 'eigenvector', 'characteristic equation', 'eigenspace'],
      examHook: {
        prompt: 'Both quadratic forms (Midterm 2024 No. 2) and matrix exponentials for ODE systems (Final 2025 No. 3 to 4) hinge on eigenvalues and eigenvectors. Why is the zero vector excluded from being an eigenvector?',
        targetOutcome: 'You can form $\\det(A - \\lambda I)=0$, find eigenvalues, check them with trace/determinant, and compute eigenspace bases.',
      },
      keyFormula: {
        label: 'Eigenvalue equation and characteristic polynomial',
        note: 'For an eigenvector $\\mathbf{v}$, the result $A\\mathbf{v}$ stays on the same line. A negative eigenvalue reverses direction; a zero eigenvalue gives the zero vector.',
      },
      body: tex`An eigenpair $(\lambda, \mathbf{v})$ satisfies $A\mathbf{v} = \lambda\mathbf{v}$ with $\mathbf{v}\neq\mathbf{0}$, requiring $\det(A - \lambda I) = 0$.

### Two instant error-check invariants (Trace & Determinant)

1. **Sum of eigenvalues equals trace:** $\sum_{i=1}^n \lambda_i = \operatorname{tr}(A)$.
2. **Product of eigenvalues equals determinant:** $\prod_{i=1}^n \lambda_i = \det(A)$.

For **real symmetric** matrices ($A^T = A$), all eigenvalues are **real** and eigenvectors for distinct eigenvalues are **mutually orthogonal**.

References: [MS2102 Ch. 3 Linear Algebra and Matrices, pp. 51 to 55](https://drive.google.com/file/d/1t5g_1PViU8FrE-HwGZ5zD_-oVPfWXQDt/view).`,
      microUnits: [
        {
          id: 'alpd-m4-u1',
          title: 'Using trace and determinant invariants',
          intuition: 'When one root of a cubic characteristic polynomial is given (as in Midterm 2024 No. 2), factor it out to get a quadratic and verify the sum of roots against $\\operatorname{tr}(A)$.',
          formal: tex`For $2\times 2$ matrices, $\lambda^2 - \operatorname{tr}(A)\lambda + \det(A) = 0$.`,
          validityBounds: 'Any nonzero scalar multiple of an eigenvector is another eigenvector for the same eigenvalue. A repeated eigenvalue may have several independent eigenvectors.',
          decisionCheck: {
            prompt: 'Matrix $A = \\begin{bmatrix}3&2\\\\ 2&3\\end{bmatrix}$ has $\\operatorname{tr}(A)=6$ and $\\det(A)=5$. What are its eigenvalues?',
            explanation: '$\\lambda^2 - 6\\lambda + 5 = (\\lambda-1)(\\lambda-5) = 0$.',
            options: [
              { id: 'a', label: '$\\lambda_1 = 1$ and $\\lambda_2 = 5$', feedback: 'Correct: $1+5=6$ and $1\\times 5=5$.' },
              { id: 'b', label: '$\\lambda_1 = 2$ and $\\lambda_2 = 3$', feedback: 'Sum is $5\\neq 6$ and product is $6\\neq 5$.' },
              { id: 'c', label: '$\\lambda_1 = -1$ and $\\lambda_2 = -5$', feedback: 'Sum is $-6\\neq +6$.' },
            ],
          },
        },
      ],
      derivations: [
        {
          id: 'alpd-m4-d1',
          title: 'Proof of orthogonality for symmetric-matrix eigenvectors',
          content: tex`If $A^T=A$ and $\lambda_1\neq\lambda_2$, then $\lambda_1(\mathbf{v}_1^T\mathbf{v}_2) = \mathbf{v}_1^T A\mathbf{v}_2 = \lambda_2(\mathbf{v}_1^T\mathbf{v}_2)$, forcing $\mathbf{v}_1^T\mathbf{v}_2 = 0$.`,
        },
      ],
      checkpoints: [
        'I verify eigenvalues using trace and determinant.',
        'I find nonzero eigenvectors from each homogeneous system and check each eigenpair.',
      ],
    },
    'alpd-m4-practice': {
      title: '3-tier practice: eigenvalues, eigenvectors, and invariants',
      tags: ['eigenvalue', 'eigenvector', 'characteristic equation'],
      intro: 'Practice finding eigenpairs and catching component-swap mistakes early.',
      questions: [
        {
          id: 'alpd-m4-p1',
          prompt: 'Matrix $A = \\begin{bmatrix}0&1\\\\ 15&-2\\end{bmatrix}$ has $\\lambda_1=3, \\lambda_2=-5$. Which is an eigenvector for $\\lambda_1=3$?',
          explanation: '$(A-3I)\\mathbf{v}=\\mathbf{0} \\implies v_2 = 3v_1$, giving $[1, 3]^T$.',
          options: [
            { id: 'a', label: '$[1,\\; 3]^T$', feedback: 'Correct: $A[1,3]^T = [3,9]^T = 3[1,3]^T$.' },
            { id: 'b', label: '$[3,\\; 1]^T$', feedback: 'Swapped components.' },
            { id: 'c', label: '$[-1,\\; 5]^T$', feedback: 'This eigenvector belongs to $\\lambda_2 = -5$.' },
          ],
        },
        {
          id: 'alpd-m4-p2',
          prompt: 'If $\\lambda = 0$ is an eigenvalue of $A$, what must be true about $A$?',
          explanation: '$\\det(A) = \\prod \\lambda_i = 0$, so $A$ is singular.',
          options: [
            { id: 'a', label: '$A$ is singular ($\\det(A) = 0$) and non-invertible.', feedback: 'Correct.' },
            { id: 'b', label: '$A$ must be the zero matrix.', feedback: 'Nonzero rank-1 matrices also have $\\lambda = 0$.' },
          ],
        },
      ],
      guidedTasks: [
        {
          id: 'alpd-m4-g1',
          title: 'Spot the eigenvector component-swap error',
          prompt: 'Inspect the eigenpair calculation for $A = \\begin{bmatrix}4&2\\\\ 1&3\\end{bmatrix}$.',
          workSample: tex`For $\lambda=5$: $(A-5I)\mathbf{v} = \begin{bmatrix}-1&2\\ 1&-2\end{bmatrix}\mathbf{v} = \mathbf{0} \implies -v_1 + 2v_2 = 0 \implies \mathbf{v} = [1, 2]^T$.`,
          question: {
            prompt: 'What went wrong on the final line?',
            explanation: '$-v_1 + 2v_2 = 0 \\implies v_1 = 2v_2$, so $\\mathbf{v} = [2, 1]^T$.',
            options: [
              { id: 'a', label: 'From $v_1 = 2v_2$, the eigenvector is $[2, 1]^T$, not $[1, 2]^T$.', feedback: 'Correct.' },
              { id: 'b', label: 'The characteristic polynomial is wrong.', feedback: 'The eigenvalues $5$ and $2$ are correct.' },
            ],
          },
        },
      ],
      essayTasks: [
        {
          id: 'alpd-m4-e1',
          title: 'Find eigenpairs of a 3x3 symmetric matrix',
          prompt: tex`Find all eigenvalues and eigenvectors of $A = \begin{bmatrix}2&1&0\\ 1&2&0\\ 0&0&5\end{bmatrix}$ and verify pairwise orthogonality.`,
          sections: ['Characteristic Equation', 'Eigenvalues & Invariant Check', 'Eigenvectors', 'Orthogonality Check'],
          hints: [
            'Exploit the block-diagonal structure of $A$.',
            'Check that the eigenvalues sum to $9$.',
            'Compute $\\mathbf{v}_i^T \\mathbf{v}_j$ for all distinct pairs.',
          ],
          rubric: [
            { id: 'r1', label: 'Characteristic equation and eigenvalues', fullCredit: 'Finds $\\lambda = 1, 3, 5$ and checks trace/det.' },
            { id: 'r2', label: 'Three eigenvectors', fullCredit: 'Obtains $[-1,1,0]^T$, $[1,1,0]^T$, $[0,0,1]^T$, or matching nonzero scalar multiples.' },
            { id: 'r3', label: 'Orthogonality proof', fullCredit: 'Shows all pairwise dot products equal zero.' },
          ],
          verifiedOutline: tex`$\lambda \in \{1, 3, 5\}$ with mutually orthogonal eigenvectors $[-1,1,0]^T$, $[1,1,0]^T$, $[0,0,1]^T$.`,
        },
      ],
    },
  },

  'alpd-m5': {
    'alpd-m5-material': {
      title: 'Matrix diagonalization and orthogonal diagonalization',
      tags: ['diagonalization', 'modal matrix', 'orthogonal matrix', 'matrix powers'],
      examHook: {
        prompt: 'Computing $e^{At}$ directly from an infinite series is tedious. How does diagonalization $A = PDP^{-1}$ reduce $e^{At}$ and $A^k$ to simple diagonal operations?',
        targetOutcome: 'You can check diagonalizability, construct $P$ and $D$, and compute $A^k$ and $e^{At}$ cleanly.',
      },
      keyFormula: {
        label: 'Diagonalization factorization and applications',
        note: 'Column $j$ of $P$ must match diagonal entry $\\lambda_j$ in $D$.',
      },
      body: tex`A square matrix $A$ is **diagonalizable** iff it has $n$ linearly independent eigenvectors, yielding $A = PDP^{-1}$.
- Distinct real eigenvalues guarantee diagonalizability over $\mathbb{R}$. If complex eigenvalues are needed, specify diagonalization over $\mathbb{C}$.
- Real symmetric matrices ($A^T=A$) are always **orthogonally diagonalizable**: normalize orthogonal eigenvectors into $P$ so $P^{-1} = P^T$ and $A = PDP^T$.

References: [MS2102 Ch. 3, pp. 51 to 55](https://drive.google.com/file/d/1t5g_1PViU8FrE-HwGZ5zD_-oVPfWXQDt/view); [WF2102 Midterm 2024 No. 2(c)](https://drive.google.com/file/d/1eN2C0S59aMbpu0gds41-Bp4NhH04s-ur/view); [WF2102 Final 2025 No. 3(b)](https://drive.google.com/file/d/1rSqIOSYuWSoVXQizGWJ8-BgErNgzugx-/view).`,
      microUnits: [
        {
          id: 'alpd-m5-u1',
          title: 'Keeping column order in P aligned with D and normalizing for orthogonal P',
          intuition: 'Forgetting to normalize orthogonal eigenvectors breaks $P^{-1} = P^T$.',
          formal: tex`For orthogonal diagonalization, normalize $\hat{\mathbf{v}}_j = \mathbf{v}_j/\|\mathbf{v}_j\|$ so $P^T P = I$.`,
          validityBounds: 'For non-symmetric matrices, $P^{-1} \\neq P^T$ even after normalization.',
          decisionCheck: {
            prompt: 'For $B=\\begin{bmatrix}3 & 2\\\\2 & 3\\end{bmatrix}$ and $D=\\operatorname{diag}(5,1)$, let $P=\\begin{bmatrix}1 & -1\\\\1 & 1\\end{bmatrix}$. Does $P^T B P=D$ hold without normalizing its columns?',
            explanation: '$P^T P = 2I$, so $P^{-1} = \\frac{1}{2}P^T$ unless each column is divided by $\\sqrt{2}$.',
            options: [
              { id: 'a', label: 'No, because $P^T P = 2I \\neq I$; normalize each column by $\\sqrt{2}$ first.', feedback: 'Correct.' },
              { id: 'b', label: 'Yes, orthogonality alone guarantees $P^T = P^{-1}$.', feedback: 'Columns must be orthonormal (unit length).' },
            ],
          },
        },
      ],
      derivations: [
        {
          id: 'alpd-m5-d1',
          title: 'Computing a matrix exponential through diagonalization',
          content: tex`Substituting $A^k = P D^k P^{-1}$ into $\sum_{k=0}^\infty \frac{(At)^k}{k!}$ factors $P$ and $P^{-1}$ outside the series, leaving $P \operatorname{diag}(e^{\lambda_1 t},\dots,e^{\lambda_n t}) P^{-1}$.`,
        },
      ],
      checkpoints: [
        'I match eigenvector column order to eigenvalue order.',
        'I build an orthonormal eigenbasis before replacing the modal matrix inverse with its transpose.',
      ],
    },
    'alpd-m5-practice': {
      title: '3-tier practice: diagonalization and matrix exponentials',
      tags: ['diagonalization', 'orthogonal matrix', 'matrix exponential'],
      intro: 'Build fluency with $P$, $D$, $P^{-1}$, $A^k$, and $e^{At}$.',
      questions: [
        {
          id: 'alpd-m5-p1',
          prompt: 'Which matrix is **not** diagonalizable over $\\mathbb{R}$?',
          explanation: 'The Jordan block $\\begin{bmatrix}2&1\\\\ 0&2\\end{bmatrix}$ has repeated $\\lambda=2$ with only one independent eigenvector.',
          options: [
            { id: 'a', label: '$\\begin{bmatrix}2 & 1\\\\ 0 & 2\\end{bmatrix}$', feedback: 'Correct.' },
            { id: 'b', label: '$\\begin{bmatrix}2 & 0\\\\ 0 & 2\\end{bmatrix}$', feedback: 'Already diagonal.' },
            { id: 'c', label: '$\\begin{bmatrix}3 & 2\\\\ 2 & 3\\end{bmatrix}$', feedback: 'Symmetric matrices are always diagonalizable.' },
          ],
        },
        {
          id: 'alpd-m5-p2',
          prompt: 'If $D = \\operatorname{diag}(1, 5)$, what is $e^{Dt}$?',
          explanation: 'Off-diagonal zeros remain $0$ in $e^{Dt}$.',
          options: [
            { id: 'a', label: '$\\begin{bmatrix}e^{t} & 0\\\\ 0 & e^{5t}\\end{bmatrix}$', feedback: 'Correct.' },
            { id: 'b', label: '$\\begin{bmatrix}e^{t} & 1\\\\ 1 & e^{5t}\\end{bmatrix}$', feedback: 'Matrix exponential is not entrywise $e^{d_{ij}}$.' },
          ],
        },
      ],
      guidedTasks: [
        {
          id: 'alpd-m5-g1',
          title: 'Complete the matrix exponential calculation',
          prompt: 'For $A = \\begin{bmatrix}3&2\\\\ 2&3\\end{bmatrix}$, $P = \\begin{bmatrix}-1&1\\\\ 1&1\\end{bmatrix}$, $D = \\operatorname{diag}(1, 5)$.',
          workSample: tex`$e^{At} = \frac{1}{2}\begin{bmatrix}-e^t & e^{5t}\\ e^t & e^{5t}\end{bmatrix}\begin{bmatrix}-1 & 1\\ 1 & 1\end{bmatrix}$.`,
          question: {
            prompt: 'What is the resulting $e^{At}$?',
            explanation: 'Check $e^{A\\cdot 0} = I$ and $(e^{At})\'|_{t=0} = A$.',
            options: [
              { id: 'a', label: '$\\frac{1}{2}\\begin{bmatrix}e^t+e^{5t} & e^{5t}-e^t\\\\ e^{5t}-e^t & e^t+e^{5t}\\end{bmatrix}$', feedback: 'Correct.' },
              { id: 'b', label: '$\\frac{1}{2}\\begin{bmatrix}e^{5t}-e^t & e^t+e^{5t}\\\\ e^t+e^{5t} & e^{5t}-e^t\\end{bmatrix}$', feedback: 'Evaluates to $\\begin{bmatrix}0&1\\\\ 1&0\\end{bmatrix}\\neq I$ at $t=0$.' },
            ],
          },
        },
      ],
      essayTasks: [
        {
          id: 'alpd-m5-e1',
          title: 'Diagonalize a matrix and compute its fourth power',
          prompt: tex`Diagonalize $A = \begin{bmatrix}1&2\\ 0&3\end{bmatrix}$ as $PDP^{-1}$ and compute $A^4$.`,
          sections: ['Eigenvalues', 'Eigenvectors & P', 'Inverse of P', 'Compute the fourth power'],
          hints: [
            'Triangular matrices display eigenvalues directly on the diagonal: $1$ and $3$.',
            'Find eigenvectors for $\\lambda=1$ and $\\lambda=3$.',
            'Evaluate $P\\operatorname{diag}(1, 81)P^{-1}$.',
          ],
          rubric: [
            { id: 'r1', label: 'Eigenvalues and eigenvectors', fullCredit: 'Finds $[1,0]^T$ and $[1,1]^T$.' },
            { id: 'r2', label: 'Consistent modal, diagonal, and inverse matrices', fullCredit: 'Correct matrices $P, D, P^{-1}$.' },
            { id: 'r3', label: 'Final fourth power', fullCredit: 'Obtains $A^4 = \\begin{bmatrix}1&80\\\\ 0&81\\end{bmatrix}$.' },
          ],
          verifiedOutline: tex`$A^4 = \begin{bmatrix}1&1\\ 0&1\end{bmatrix}\begin{bmatrix}1&0\\ 0&81\end{bmatrix}\begin{bmatrix}1&-1\\ 0&1\end{bmatrix} = \begin{bmatrix}1&80\\ 0&81\end{bmatrix}$.`,
        },
      ],
    },
  },

  'alpd-m6': {
    'alpd-m6-material': {
      title: 'Quadratic forms, matrix symmetrization, and principal-axis reduction',
      tags: ['quadratic form', 'quadratic expression', 'symmetrization', 'principal axes', 'definiteness'],
      examHook: {
        prompt: 'In WF2102 Midterm 2024 No. 2, matrix $A$ in $Q(\\mathbf{x})=\\mathbf{x}^T A\\mathbf{x}$ is not symmetric. How do you build the unique symmetric matrix $B$ and eliminate all cross-product terms?',
        targetOutcome: 'You can expand $Q(\\mathbf{x})$, symmetrize $A$ to $B=\\frac{1}{2}(A+A^T)$, and reduce $Q$ to diagonal form $Q(\\mathbf{y})=\\mathbf{y}^T D\\mathbf{y}$.',
      },
      keyFormula: {
        label: 'Symmetrization & Principal Axis Theorem',
        note: 'With orthogonal $P$ ($P^T P = I$), $\\mathbf{x} = P\\mathbf{y} \\iff \\mathbf{y} = P^T \\mathbf{x}$.',
      },
      body: tex`Because $x_i x_j = x_j x_i$, any real quadratic form $Q(\mathbf{x}) = \mathbf{x}^T A \mathbf{x}$ is uniquely represented by the symmetric matrix $B = \frac{1}{2}(A + A^T)$ where $b_{ij} = \frac{1}{2}(a_{ij} + a_{ji})$.

### Definiteness classification from eigenvalues of $B$

| Eigenvalue Signs | Quadratic Form Type | Geometric / Energy Meaning |
| --- | --- | --- |
| All $\lambda_i > 0$ | **Positive definite** | Strict minimum at the origin; $Q=c>0$ gives an ellipsoid |
| All $\lambda_i < 0$ | **Negative definite** | Local maximum |
| Mixed signs | **Indefinite** | Saddle point / hyperboloid |
| All $\lambda_i \ge 0$ (with a zero) | **Positive semidefinite** | Has a direction with zero quadratic value |
| All $\lambda_i \le 0$ (with a zero) | **Negative semidefinite** | Never positive and has a zero direction |

References: [WF2102 Midterm 2024 No. 2](https://drive.google.com/file/d/1eN2C0S59aMbpu0gds41-Bp4NhH04s-ur/view); [MS2102 Ch. 3, pp. 10 to 11, 51 to 55](https://drive.google.com/file/d/1t5g_1PViU8FrE-HwGZ5zD_-oVPfWXQDt/view).`,
      microUnits: [
        {
          id: 'alpd-m6-u1',
          title: 'Why symmetrizing A is mandatory before finding eigenvalues',
          intuition: 'Only the symmetric matrix $B = \\frac{1}{2}(A + A^T)$ guarantees an orthogonal change of coordinates $\\mathbf{x} = P\\mathbf{y}$ that removes cross terms.',
          formal: tex`$\mathbf{x}^T A \mathbf{x} = \mathbf{x}^T \left(\frac{A+A^T}{2}\right)\mathbf{x}$.`,
          validityBounds: 'Never use eigenvalues of a non-symmetric $A$ directly for $Q(\\mathbf{y}) = \\mathbf{y}^T D \\mathbf{y}$.',
          decisionCheck: {
            prompt: 'For $A = \\begin{bmatrix}4&-1\\\\ 5&-5\\end{bmatrix}$, what is $b_{12}=b_{21}$ in symmetric $B$?',
            explanation: '$b_{12} = \\frac{1}{2}(-1 + 5) = 2$.',
            options: [
              { id: 'a', label: '$2$', feedback: 'Correct.' },
              { id: 'b', label: '$4$', feedback: 'Forgot to divide the cross-term coefficient by 2.' },
              { id: 'c', label: '$-3$', feedback: 'Took the difference instead of the average.' },
            ],
          },
        },
      ],
      derivations: [
        {
          id: 'alpd-m6-d1',
          title: 'Check the quadratic value after changing coordinates',
          content: tex`With $\mathbf{x} = P\mathbf{y}$ and $B = PDP^T$, $\mathbf{x}^T B\mathbf{x} = \mathbf{y}^T P^T (PDP^T) P\mathbf{y} = \mathbf{y}^T D\mathbf{y} = \sum \lambda_i y_i^2$.`,
        },
      ],
      checkpoints: [
        'I can build the symmetric matrix representing a quadratic form.',
        'I can change coordinates with an orthonormal basis and check that the quadratic value stays the same.',
      ],
    },
    'alpd-m6-practice': {
      title: '3-tier practice: quadratic forms, symmetrization, and principal axes',
      tags: ['quadratic form', 'symmetrization', 'orthogonal diagonalization'],
      intro: 'Practice symmetrizing matrices, classifying definiteness, and verifying coordinate transformations.',
      questions: [
        {
          id: 'alpd-m6-p1',
          prompt: 'For $Q(x_1, x_2) = 5x_1^2 - 6x_1 x_2 + 5x_2^2$, what is the diagonalized form $Q(\\mathbf{y})$?',
          explanation: '$B = \\begin{bmatrix}5&-3\\\\ -3&5\\end{bmatrix}$ has eigenvalues $2$ and $8$.',
          options: [
            { id: 'a', label: '$2y_1^2 + 8y_2^2$ (positive definite)', feedback: 'Correct.' },
            { id: 'b', label: '$-y_1^2 + 11y_2^2$ (indefinite)', feedback: 'Forgot to halve $-6$ to $-3$.' },
          ],
        },
        {
          id: 'alpd-m6-p2',
          prompt: 'How is $Q(\\mathbf{y}) = -6.08 y_1^2 + 4.32 y_2^2 + 7.77 y_3^2$ classified?',
          explanation: 'Mixed positive and negative eigenvalues mean indefinite.',
          options: [
            { id: 'a', label: 'Indefinite', feedback: 'Correct.' },
            { id: 'b', label: 'Positive definite because two eigenvalues are positive.', feedback: 'Positive definite requires ALL eigenvalues to be positive.' },
          ],
        },
      ],
      guidedTasks: [
        {
          id: 'alpd-m6-g1',
          title: 'Spot the error in computing y from x',
          prompt: 'A student checks $Q(\\mathbf{y}_0)$ at $\\mathbf{x}_0 = [3,0,-1]^T$ using orthogonal $P$ where $\\mathbf{x} = P\\mathbf{y}$.',
          workSample: tex`The student computes $\mathbf{y}_0 = P\mathbf{x}_0$ and gets a different value from $Q(\mathbf{x}_0)=43$.`,
          question: {
            prompt: 'Why did the two values disagree?',
            explanation: '$\\mathbf{x} = P\\mathbf{y} \\implies \\mathbf{y} = P^{-1}\\mathbf{x} = P^T\\mathbf{x}$.',
            options: [
              { id: 'a', label: 'The inverse transformation is $\\mathbf{y}_0 = P^T \\mathbf{x}_0$, not $P\\mathbf{x}_0$.', feedback: 'Correct.' },
              { id: 'b', label: 'Quadratic forms are not invariant under rotation.', feedback: 'Quadratic forms are scalar invariants.' },
            ],
          },
        },
      ],
      essayTasks: [
        {
          id: 'alpd-m6-e1',
          title: 'Reduce a 2x2 quadratic form to principal axes',
          prompt: tex`Given $Q(\mathbf{x}) = \mathbf{x}^T \begin{bmatrix}3&4\\ 0&3\end{bmatrix}\mathbf{x}$, find $Q(x_1, x_2)$ and symmetric $B$, orthogonally diagonalize $B$ to get $Q(\mathbf{y})$, and verify at $\mathbf{x}=[2,-1]^T$.`,
          sections: ['Expansion & Symmetric B', 'Eigen & Orthogonal P', 'Diagonal form', 'Numerical Verification'],
          hints: [
            'Form $B = \\begin{bmatrix}3&2\\\\ 2&3\\end{bmatrix}$.',
            'Find eigenvalues $1, 5$ and unit eigenvectors (divide by $\\sqrt{2}$).',
            'Compute $\\mathbf{y} = P^T\\mathbf{x}$ and verify $Q(\\mathbf{x}) = Q(\\mathbf{y}) = 7$.',
          ],
          rubric: [
            { id: 'r1', label: 'Polynomial and symmetric B', fullCredit: '$3x_1^2 + 4x_1 x_2 + 3x_2^2$ and $B = \\begin{bmatrix}3&2\\\\ 2&3\\end{bmatrix}$.' },
            { id: 'r2', label: 'Orthogonal diagonalization', fullCredit: '$\\lambda=1,5$, $P=\\frac{1}{\\sqrt{2}}\\begin{bmatrix}-1&1\\\\ 1&1\\end{bmatrix}$, $Q(\\mathbf{y})=y_1^2+5y_2^2$.' },
            { id: 'r3', label: 'Check at the given point', fullCredit: 'Shows $Q(\\mathbf{x})=7$ and $Q(\\mathbf{y})=9/2+5/2=7$.' },
          ],
          verifiedOutline: tex`$Q(\mathbf{x}) = 3x_1^2 + 4x_1 x_2 + 3x_2^2$, $Q(\mathbf{y}) = y_1^2 + 5y_2^2$, and both evaluate to $7$ at $\mathbf{x}=[2,-1]^T$.`,
        },
      ],
    },
  },

  'alpd-m7': {
    'alpd-m7-material': {
      title: 'Single ODE solutions: first-order, second-order, and Laplace transform',
      tags: ['first-order ODE', 'separable', 'exact DE', 'integrating factor', 'candidate solution', 'undetermined coefficients', 'variation of parameters', 'Laplace transform'],
      examHook: {
        prompt: 'WF2102 Final 2025 No. 1 to 2 tests five methods in one sitting: integrating factor, undetermined coefficients, variation of parameters, Laplace transform, and candidate solution. How do you choose the right method and avoid resonance pitfalls?',
        targetOutcome: 'You can solve first-order ODEs (separable, exact, integrating factor) and second-order ODEs (candidate solution, undetermined coefficients, variation of parameters, Laplace transform).',
      },
      keyFormula: {
        label: 'Total linear ODE solution & Laplace derivative rule',
        note: 'Always apply initial conditions to the **total** solution $y(t) = y_h(t) + y_p(t)$, never to $y_h(t)$ alone.',
      },
      body: tex`Method selection for a single ODE depends on **order**, **linearity**, and the **forcing function** $g(t)$.

### Decision map for single ODE methods

| ODE Class | Standard Form | Primary Method |
| --- | --- | --- |
| First-order separable | $g(y)\,dy = f(x)\,dx$ | Direct integration |
| First-order exact | $M\,dx + N\,dy = 0$, $M_y = N_x$ | Potential function $u(x,y) = C$ |
| First-order linear | $y' + P(t)y = Q(t)$ | **Integrating factor** $\mu(t) = e^{\int P(t)\,dt}$ |
| Second-order homogeneous (const. coeff.) | $ay'' + by' + cy = 0$ | **Candidate solution** $y = e^{rt}$ |
| Second-order nonhomogeneous (poly/exp/sin/cos) | $ay'' + by' + cy = g(t)$ | **Undetermined coefficients** (check modification rule!) |
| Second-order general nonhomogeneous | $y'' + p(t)y' + q(t)y = g(t)$ | **Variation of parameters** via Wronskian $W$ |
| IVPs / piecewise inputs | Constant coefficients + ICs | **Laplace transform** $\to$ partial fractions $\to \mathcal{L}^{-1}$ |

References: [MS2102 Ch. 6 ODE, pp. 6 to 31](https://drive.google.com/file/d/1g2Xd_slCb-9HBxwhG02rJ4szuNr0MKxt/view); [MS2102 Ch. 7 Laplace Transform, pp. 2 to 14](https://drive.google.com/file/d/1Obo6PC8_kA8en6fbjZZ_G8zHwbNdXmqz/view); [WF2102 Final 2025 p. 2 (Laplace Table)](https://drive.google.com/file/d/1rSqIOSYuWSoVXQizGWJ8-BgErNgzugx-/view).`,
      microUnits: [
        {
          id: 'alpd-m7-u4',
          title: 'Separating variables without losing constant solutions',
          intuition: 'We can integrate each side once the variables are separate. Before dividing by a function of $y$, check whether that function can be zero.',
          formal: tex`For $y'=f(x)g(y)$ with $g(y)\neq0$, separate $\frac{dy}{g(y)}=f(x)\,dx$. If $g(c)=0$, also test the constant solution $y=c$ in the original equation.`,
          validityBounds: 'Division only applies on intervals where the denominator is nonzero. Check any constant solutions that division removed.',
          decisionCheck: {
            prompt: tex`A student divides $y'=2xy$ by $y$, then says $y=0$ is not a solution. What needs fixing?`,
            explanation: tex`For $y\neq0$, integration gives $\ln|y|=x^2+C$. The family $y=Ce^{x^2}$ also includes $y=0$ when $C=0$.`,
            options: [
              { id: 'a', label: 'Test $y=0$ in the original equation; it is valid even though division excludes it.', feedback: 'Correct. Both sides of the original equation are zero when $y=0$.' },
              { id: 'b', label: 'Discard $y=0$ because a denominator cannot be zero.', feedback: 'That restriction belongs to the division step, not the original equation.' },
            ],
          },
        },
        {
          id: 'alpd-m7-u5',
          title: 'Finding a function whose derivatives give an exact ODE',
          intuition: 'In an exact ODE, both terms come from derivatives of one function. We find that function, then keep its value constant along a solution.',
          formal: tex`For $M\,dx+N\,dy=0$, find $F$ with $F_x=M$ and $F_y=N$. On an open simply connected region, continuous partial derivatives and $M_y=N_x$ ensure such an $F$ exists. Integrate $M$ with respect to $x$: $F=\int M\,dx+h(y)$, then match $F_y=N$.`,
          validityBounds: 'Hold y constant while integrating over x. The term h(y) can be a function of $y$, not just a numerical constant.',
          decisionCheck: {
            prompt: tex`For $(2xy+3)\,dx+(x^2-4y)\,dy=0$, integration over $x$ gives $F=x^2y+3x+h(y)$. What comes next?`,
            explanation: tex`Integrating $h'(y)=-4y$ gives $h=-2y^2$. The implicit solution family is $x^2y+3x-2y^2=C$.`,
            options: [
              { id: 'a', label: tex`Match $F_y=x^2+h'(y)$ with $x^2-4y$, giving $h'(y)=-4y$.`, feedback: 'Correct. Matching ensures $F$ also produces the right $dy$ term.' },
              { id: 'b', label: 'Set $h(y)=0$ because the integration constant does not matter.', feedback: 'The term $h(y)$ holds information that differentiation over $x$ removes. Dropping it can change the ODE.' },
            ],
          },
        },
        {
          id: 'alpd-m7-u1',
          title: 'Integrating factors for first-order linear ODEs',
          intuition: 'Multiplying $y\' + P(t)y = Q(t)$ by $\\mu(t) = e^{\\int P(t)\\,dt}$ collapses the LHS into an exact product derivative $\\frac{d}{dt}[\\mu y]$.',
          formal: tex`$$\frac{d}{dt}[\mu(t)y(t)]=\mu(t)Q(t) \implies y(t)=\frac{1}{\mu(t)}\left(\int\mu(t)Q(t)\,dt+C\right).$$ For a non-exact equation $M\,dx+N\,dy=0$, if $R=(M_y-N_x)/N$ depends only on $x$, use $\mu(x)=e^{\int R(x)\,dx}$ where $N\neq0$. If $S=(N_x-M_y)/M$ depends only on $y$, use $\mu(y)=e^{\int S(y)\,dy}$ where $M\neq0$. Check exactness again after multiplying the entire equation.`,
          validityBounds: 'Normalize the leading coefficient of $y\'$ to $1$ before identifying $P(t)$.',
          decisionCheck: {
            prompt: 'For $y\' + 3y = 9t$, what is the integrating factor $\\mu(t)$?',
            explanation: '$P(t) = 3 \\implies \\mu(t) = e^{\\int 3\\,dt} = e^{3t}$.',
            options: [
              { id: 'a', label: '$\\mu(t) = e^{3t}$', feedback: 'Correct.' },
              { id: 'b', label: '$\\mu(t) = e^{-3t}$', feedback: 'Sign error on $P(t) = +3$.' },
              { id: 'c', label: '$\\mu(t) = e^{9t^2/2}$', feedback: 'Use $P(t)$ (coefficient of $y$), not $Q(t)$.' },
            ],
          },
        },
        {
          id: 'alpd-m7-u2',
          title: 'Modification rule & variation of parameters',
          intuition: 'Multiply the undetermined-coefficient guess by $t$ (or $t^2$ for a double root) whenever it overlaps with $y_h$.',
          formal: tex`$y_p = -y_1\int \frac{y_2 g}{W}\,dt + y_2\int \frac{y_1 g}{W}\,dt$ where $W = y_1 y_2' - y_2 y_1'$.`,
          validityBounds: 'Divide by the leading coefficient $a$ so the equation starts with $y\'\'$ before applying variation of parameters.',
          decisionCheck: {
            prompt: 'For $y\'\' + 5y\' - 14y = e^{2t}$ with characteristic roots $-7$ and $2$, what is the right guess for $y_p$?',
            explanation: '$r = 2$ is a simple root, so multiply $Ae^{2t}$ by $t$.',
            options: [
              { id: 'a', label: '$y_p(t) = A t e^{2t}$', feedback: 'Correct.' },
              { id: 'b', label: '$y_p(t) = A e^{2t}$', feedback: 'Collapses to $0 = e^{2t}$ because $e^{2t}$ is in $y_h$.' },
              { id: 'c', label: '$y_p(t) = A t^2 e^{2t}$', feedback: '$t^2$ is only needed for a repeated root $r = 2$.' },
            ],
          },
        },
        {
          id: 'alpd-m7-u3',
          title: 'Laplace transform for IVPs and piecewise inputs',
          intuition: 'Laplace turns time derivatives into powers of $s$ and embeds initial conditions directly.',
          formal: tex`$\mathcal{L}\{f(t)\} = \int_0^\infty f(t)e^{-st}\,dt$, $\mathcal{L}\{u_s(t-a)g(t-a)\} = e^{-as}G(s)$.`,
          validityBounds: 'Complete the square $(s+a)^2 + b^2$ for irreducible quadratics before inverting.',
          decisionCheck: {
            prompt: 'For $\\ddot{x} + 4\\dot{x} + 5x = 8$ with $x(0)=10, \\dot{x}(0)=4$, what is the Laplace transform of the LHS?',
            explanation: '$(s^2 X - 10s - 4) + 4(sX - 10) + 5X = (s^2+4s+5)X - 10s - 44$.',
            options: [
              { id: 'a', label: '$(s^2 + 4s + 5)X(s) - 10s - 44$', feedback: 'Correct.' },
              { id: 'b', label: '$(s^2 + 4s + 5)X(s) - 10s - 4$', feedback: 'Dropped $-4x(0) = -40$.' },
              { id: 'c', label: '$(s^2 + 4s + 5)X(s) - 4s - 10$', feedback: 'Swapped $x(0)$ and $\\dot{x}(0)$.' },
            ],
          },
        },
      ],
      derivations: [
        {
          id: 'alpd-m7-d2',
          title: 'Worked example: a separable ODE with an initial condition',
          content: tex`**Practice example:** solve $y'=2xy$ with $y(0)=3$. These numbers belong to a practice example, not an extra exam problem.

1. Since the initial value is nonzero, start on an interval where $y\neq0$. Separate $dy/y=2x\,dx$.
2. Integrate both sides: $\ln|y|=x^2+C_1$, giving $y=Ce^{x^2}$.
3. Apply $y(0)=3$ to get $C=3$. Hence $\boxed{y(x)=3e^{x^2}}$.
4. Check the derivative: $y'=6xe^{x^2}=2xy$. Check the initial value too. The constant solution $y=0$ satisfies the ODE but fails $y(0)=3$.

Separation and direct integration solve this equation, so we do not need an integrating factor.`,
        },
        {
          id: 'alpd-m7-d3',
          title: 'Worked example: an exact ODE with an implicit solution',
          content: tex`**Practice example:** solve $(2xy+3)\,dx+(x^2-4y)\,dy=0$ with $y(0)=1$.

1. Set $M=2xy+3$ and $N=x^2-4y$. Since $M_y=N_x=2x$, the equation is exact on $\mathbb{R}^2$.
2. Integrate $M$ over $x$: $F=x^2y+3x+h(y)$. Keep $y$ fixed during this step.
3. Differentiate over $y$ and match $N$: $x^2+h'(y)=x^2-4y$, so $h=-2y^2$.
4. Write $F=C$. The initial value gives $C=-2$, so $\boxed{x^2y+3x-2y^2=-2}$.
5. The total differential of this result gives $M\,dx+N\,dy=0$ again. At $(0,1)$, $F_y=-4\neq0$, so the implicit result defines a local branch $y(x)$.

We can keep the implicit form. There is no need to choose a square-root branch before checking its initial value.`,
        },
        {
          id: 'alpd-m7-d1',
          title: 'Three root types for a second-order homogeneous ODE',
          content: tex`1. Distinct real roots: $C_1 e^{r_1 t} + C_2 e^{r_2 t}$. 2. Repeated root: $(C_1 + C_2 t)e^{rt}$. 3. Complex conjugate $\alpha\pm i\beta$: $e^{\alpha t}(C_1\cos\beta t + C_2\sin\beta t)$.`,
        },
      ],
      checkpoints: [
        'I can pick the fastest valid method for first- and second-order ODEs.',
        'I check overlap with the homogeneous solution before choosing a particular solution and apply initial conditions to the total solution.',
      ],
    },
    'alpd-m7-practice': {
      title: '3-tier practice: first-order, second-order, and Laplace ODEs',
      tags: ['single ODE', 'integrating factor', 'undetermined coefficients', 'variation of parameters', 'Laplace'],
      intro: 'Practice exactness checks, double-root modification, and Laplace inversion.',
      questions: [
        {
          id: 'alpd-m7-p1',
          prompt: 'Is $(2xy + 3)\\,dx + (x^2 - 4y)\\,dy = 0$ exact?',
          explanation: '$M_y = 2x = N_x$, so it is exact with $u(x,y) = x^2 y + 3x - 2y^2 = C$.',
          options: [
            { id: 'a', label: 'Yes, because $\\partial M/\\partial y = 2x = \\partial N/\\partial x$.', feedback: 'Correct.' },
            { id: 'b', label: 'No, because of the $2xy$ term.', feedback: 'Cross terms do not prevent exactness.' },
          ],
        },
        {
          id: 'alpd-m7-p2',
          prompt: 'For $\\ddot{x} + 6\\dot{x} + 9x = 4e^{-3t}$, what is the proper particular guess $x_p(t)$?',
          explanation: '$(r+3)^2 = 0$ has double root $-3$, so multiply by $t^2$.',
          options: [
            { id: 'a', label: '$x_p(t) = A t^2 e^{-3t}$', feedback: 'Correct.' },
            { id: 'b', label: '$x_p(t) = A t e^{-3t}$', feedback: '$te^{-3t}$ is already in $x_h$.' },
            { id: 'c', label: '$x_p(t) = A e^{-3t}$', feedback: '$e^{-3t}$ is already in $x_h$.' },
          ],
        },
      ],
      guidedTasks: [
        {
          id: 'alpd-m7-g1',
          title: 'Spot the error in applying initial conditions',
          prompt: 'Inspect the solution of $\\ddot{x} + 4\\dot{x} + 3x = 1$ with $x(0)=1, \\dot{x}(0)=0$.',
          workSample: tex`Student solves $x_h(0)=1, \dot{x}_h(0)=0$ first, then adds $x_p = 1/3$ afterward.`,
          question: {
            prompt: 'Why is this wrong?',
            explanation: 'Initial conditions apply to the total solution $x = x_h + x_p$, giving $x(t) = \\frac{1}{3} + e^{-t} - \\frac{1}{3}e^{-3t}$.',
            options: [
              { id: 'a', label: 'ICs must be applied to the **total** solution $x_h + x_p$, not $x_h$ alone.', feedback: 'Correct.' },
              { id: 'b', label: 'The particular solution should be $x_p = 1$.', feedback: '$x_p = 1/3$ is correct.' },
            ],
          },
        },
      ],
      essayTasks: [
        {
          id: 'alpd-m7-e1',
          title: 'Solve a second-order IVP via Laplace transform',
          prompt: tex`Use Laplace transform to solve $\ddot{x} + 4\dot{x} + 3x = 1$ with $x(0) = 1$ and $\dot{x}(0) = 0$.`,
          sections: ['Transform Both Sides', 'Solve for X(s)', 'Partial Fractions', 'Inverse Laplace & IC Check'],
          hints: [
            'Use $\\mathcal{L}\\{\\ddot{x}\\} = s^2 X - s$ and $\\mathcal{L}\\{1\\} = 1/s$.',
            'Decompose $\\frac{s^2+4s+1}{s(s+1)(s+3)}$.',
            'Check $x(0)=1$ and $\\dot{x}(0)=0$ on your final answer.',
          ],
          rubric: [
            { id: 'r1', label: 'Laplace transform and X(s)', fullCredit: 'Obtains $X(s) = \\frac{s^2+4s+1}{s(s+1)(s+3)}$.' },
            { id: 'r2', label: 'Partial fractions', fullCredit: 'Finds $A=1/3, B=1, C=-1/3$.' },
            { id: 'r3', label: 'Inverse Laplace and IC verification', fullCredit: '$x(t) = \\frac{1}{3} + e^{-t} - \\frac{1}{3}e^{-3t}$ verified at $t=0$.' },
          ],
          verifiedOutline: tex`$X(s) = \frac{1/3}{s} + \frac{1}{s+1} - \frac{1/3}{s+3} \implies x(t) = \frac{1}{3} + e^{-t} - \frac{1}{3}e^{-3t}$.`,
        },
      ],
    },
  },

  'alpd-m8': {
    'alpd-m8-material': {
      title: 'Fundamental matrices, exponentials, and ODE systems',
      tags: ['ODE system', 'state space', 'fundamental matrix', 'matrix exponential', 'variation of parameters'],
      examHook: {
        prompt: 'WF2102 Final 2025 No. 3 to 4 combines diagonalization for $e^{At}$ with converting a second-order ODE into a first-order system and solving it completely. How do Chapters 1 to 5 unite here?',
        targetOutcome: 'You can convert higher-order ODEs to $\\dot{\\mathbf{x}} = A\\mathbf{x} + \\mathbf{g}(t)$, build $\\Phi(t)$ and $e^{At}$, and compute total solutions.',
      },
      keyFormula: {
        label: 'Total solution via matrix exponential / variation of parameters',
        note: '$e^{At} = \\Phi(t)\\Phi^{-1}(0)$ is the normalized fundamental matrix satisfying $e^{A\\cdot 0} = I$.',
      },
      body: tex`For a linear ODE with constant coefficients, we can collect the function and its derivatives into a first-order system with a constant matrix $A$: $\dot{\mathbf{x}}(t) = A\mathbf{x}(t) + \mathbf{g}(t)$.

### Two equivalent solution pathways

1. **Matrix Exponential (Matrix Integrating Factor):** Multiply by $e^{-At}$ to integrate $\frac{d}{dt}[e^{-At}\mathbf{x}] = e^{-At}\mathbf{g}(t)$, giving $\mathbf{x}(t) = e^{At}\mathbf{x}(0) + \int_0^t e^{A(t-\tau)}\mathbf{g}(\tau)\,d\tau$.
2. **Fundamental Matrix & Variation of Parameters:** If $A$ has $n$ independent eigenvectors, build $\Phi(t) = [\mathbf{v}_1 e^{\lambda_1 t}\;\dots\;\mathbf{v}_n e^{\lambda_n t}]$, compute $\mathbf{x}_p(t) = \Phi(t)\int \Phi^{-1}(t)\mathbf{g}(t)\,dt$, and apply $\mathbf{x}(0)$.

A matrix exponential still exists through its power series when $A$ is not diagonalizable. For time-varying coefficients, use a fundamental matrix satisfying $\Phi'(t)=A(t)\Phi(t)$. Variation of parameters still applies, but $e^{A(t)t}$ is generally not a fundamental matrix.

References: [WF2102 Final 2025 No. 3 to 4](https://drive.google.com/file/d/1rSqIOSYuWSoVXQizGWJ8-BgErNgzugx-/view); [MS2202 (2019 Curriculum) Midterm 2 2024 No. 5](https://drive.google.com/file/d/1xt3_ekLgoxyhuTozzqbKs1zie8PfybPY/view); [Final 2024 No. 2](https://drive.google.com/file/d/1xrzvsxZnBxqN6htRJNuIXys3ZQCKjyVO/view).`,
      microUnits: [
        {
          id: 'alpd-m8-u1',
          title: 'Distinguish fundamental matrices from matrix exponentials',
          intuition: '$\\Phi(0) = P$ is not generally the identity matrix; only $e^{At} = \\Phi(t)\\Phi^{-1}(0)$ equals $I$ at $t=0$.',
          formal: tex`If $A = PDP^{-1}$, then $\Phi(t) = P e^{Dt}$ and $e^{At} = \Phi(t)\Phi^{-1}(0) = P e^{Dt} P^{-1}$.`,
          validityBounds: 'Never write $\\mathbf{x}_h(t) = \\Phi(t)\\mathbf{x}_0$ without $\\Phi^{-1}(0)$.',
          decisionCheck: {
            prompt: 'Given $\\Phi(t) = P e^{Dt}$, which formula satisfies $\\mathbf{x}_h(0) = \\mathbf{x}_0$?',
            explanation: '$\\Phi(t)\\Phi^{-1}(0)\\mathbf{x}_0$ equals $I\\mathbf{x}_0 = \\mathbf{x}_0$ at $t = 0$.',
            options: [
              { id: 'a', label: '$\\mathbf{x}_h(t) = \\Phi(t)\\Phi^{-1}(0)\\mathbf{x}_0 = e^{At}\\mathbf{x}_0$', feedback: 'Correct.' },
              { id: 'b', label: '$\\mathbf{x}_h(t) = \\Phi(t)\\mathbf{x}_0$', feedback: 'Evaluates to $P\\mathbf{x}_0 \\neq \\mathbf{x}_0$ at $t=0$.' },
              { id: 'c', label: '$\\mathbf{x}_h(t) = e^{Dt}\\mathbf{x}_0$', feedback: 'Missing modal basis matrices $P$ and $P^{-1}$.' },
            ],
          },
        },
      ],
      derivations: [
        {
          id: 'alpd-m8-d1',
          title: 'Deriving the matrix integrating factor formula',
          content: tex`Left-multiplying $\dot{\mathbf{x}} - A\mathbf{x} = \mathbf{g}(t)$ by $e^{-At}$ gives $\frac{d}{dt}(e^{-At}\mathbf{x}) = e^{-At}\mathbf{g}(t)$; integrating from $0$ to $t$ yields $\mathbf{x}(t) = e^{At}\mathbf{x}(0) + \int_0^t e^{A(t-\tau)}\mathbf{g}(\tau)\,d\tau$.`,
        },
      ],
      checkpoints: [
        'I can convert a second-order ODE into a first-order system.',
        'I can build a fundamental matrix, compute a matrix exponential, and apply variation of parameters.',
      ],
    },
    'alpd-m8-practice': {
      title: '3-tier practice: ODE systems, fundamental matrices, and variation of parameters',
      tags: ['ODE system', 'fundamental matrix', 'matrix exponential', 'variation of parameters'],
      intro: 'Practice state-space conversion, simplifying hidden coupling terms, and verifying $e^{At}$.',
      questions: [
        {
          id: 'alpd-m8-p1',
          prompt: 'Converting $y\'\' + 2y\' - 15y = 2t$ with $x_1 = y, x_2 = y\'$ gives which matrix $A$?',
          explanation: '$\\dot{x}_2 = 15x_1 - 2x_2 + 2t$.',
          options: [
            { id: 'a', label: '$A = \\begin{bmatrix}0 & 1\\\\ 15 & -2\\end{bmatrix}$', feedback: 'Correct.' },
            { id: 'b', label: '$A = \\begin{bmatrix}0 & 1\\\\ -15 & 2\\end{bmatrix}$', feedback: 'Forgot to flip signs when moving terms to the RHS.' },
          ],
        },
        {
          id: 'alpd-m8-p2',
          prompt: 'Simplifying $\\dot{x}_1 - 3x_1 - 4x_2 = e^{2t}(3 - 2e^{-2t}x_2)$ yields:',
          explanation: '$e^{2t}(-2e^{-2t}x_2) = -2x_2$, combining with $+4x_2$ to give $+2x_2$.',
          options: [
            { id: 'a', label: '$\\dot{x}_1 = 3x_1 + 2x_2 + 3e^{2t}$', feedback: 'Correct.' },
            { id: 'b', label: '$\\dot{x}_1 = 3x_1 + 4x_2 + 3e^{2t} - 2e^{-2t}x_2$', feedback: 'Did not distribute $e^{2t}$ across the parentheses.' },
          ],
        },
      ],
      guidedTasks: [
        {
          id: 'alpd-m8-g1',
          title: 'Check a candidate matrix exponential',
          prompt: 'Check $e^{At} = \\frac{1}{8}\\begin{bmatrix}5e^{3t}+3e^{-5t} & e^{3t}-e^{-5t}\\\\ 15e^{3t}-15e^{-5t} & 3e^{3t}+5e^{-5t}\\end{bmatrix}$ for $A = \\begin{bmatrix}0&1\\\\ 15&-2\\end{bmatrix}$.',
          workSample: tex`At $t=0$: $e^{A\cdot 0} = I$, and $\left.\frac{d}{dt}e^{At}\right|_{t=0} = \frac{1}{8}\begin{bmatrix}0 & 8\\ 120 & -16\end{bmatrix}$.`,
          question: {
            prompt: 'Does the derivative at $t=0$ match $A$?',
            explanation: tex`Dividing by $8$ gives $A$. These initial checks catch errors; a full proof also verifies $E'(t)=AE(t)$ for all $t$.`,
            options: [
              { id: 'a', label: 'Yes, it equals $\\begin{bmatrix}0 & 1\\\\ 15 & -2\\end{bmatrix} = A$.', feedback: 'Correct.' },
              { id: 'b', label: 'No, entry $(2,1)$ is $120$, not $15$.', feedback: 'Remember the outer factor $\\frac{1}{8}$.' },
            ],
          },
        },
      ],
      essayTasks: [
        {
          id: 'alpd-m8-e1',
          title: 'Solve a homogeneous system with two variables',
          prompt: tex`Given $\dot{\mathbf{x}} = \begin{bmatrix}1&2\\ 2&1\end{bmatrix}\mathbf{x}$ with $\mathbf{x}(0)=[2,0]^T$, compute $e^{At}$ via diagonalization and find $\mathbf{x}(t)$.`,
          sections: ['Eigen & Diagonalization', 'Matrix exponential', 'Homogeneous Solution x(t)', 'IC Check'],
          hints: [
            'Eigenvalues are $-1$ and $3$ with eigenvectors $[-1,1]^T$ and $[1,1]^T$.',
            'Compute $P e^{Dt} P^{-1}$ and check $e^{A\\cdot 0} = I$.',
            'Multiply $e^{At}\\mathbf{x}(0)$ and verify $\\mathbf{x}(0)=[2,0]^T$.',
          ],
          rubric: [
            { id: 'r1', label: 'Eigenvalues and eigenvectors', fullCredit: 'Finds $\\lambda=-1, 3$ and $P$.' },
            { id: 'r2', label: 'Matrix exponential', fullCredit: 'Computes $\\frac{1}{2}\\begin{bmatrix}e^{-t}+e^{3t}&e^{3t}-e^{-t}\\\\ e^{3t}-e^{-t}&e^{-t}+e^{3t}\\end{bmatrix}$.' },
            { id: 'r3', label: 'Solution x(t) and IC check', fullCredit: 'Obtains $[e^{-t}+e^{3t}, e^{3t}-e^{-t}]^T$ and verifies at $t=0$.' },
          ],
          verifiedOutline: tex`$\mathbf{x}(t) = e^{At}\begin{bmatrix}2\\ 0\end{bmatrix} = \begin{bmatrix}e^{-t}+e^{3t}\\ e^{3t}-e^{-t}\end{bmatrix}$.`,
        },
      ],
    },
  },
};
