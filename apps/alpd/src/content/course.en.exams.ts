import type { LessonTranslation } from '@tutor/core';
import { tex } from './helpers';

export const enExams: Record<string, Record<string, LessonTranslation>> = {
  'alpd-m1': {
    'alpd-wf2102-uts24-q4': {
      title: 'Midterm 2024 No. 4: Linear independence and basis of a vector set',
      source: 'WF2102 Linear Algebra and Differential Equations · Midterm 2024 No. 4',
      tags: ['WF2102', 'linear space', 'linear independence', 'basis'],
      known: 'Three vectors in $\\mathbb{R}^3$: $\\mathbf{v}_1=(6,-2,4)$, $\\mathbf{v}_2=(1,0,-2)$, and $\\mathbf{v}_3=(5,-1,-2)$.',
      assumptions: [
        'Vector space is $\\mathbb{R}^3$ over the real numbers.',
        'Elementary row operations preserve column linear-dependence relations, so pivot column indices pick original basis vectors.',
      ],
      statement: tex`Given the following set of vectors (15%):
$$S = \{(6, -2, 4),\; (1, 0, -2),\; (5, -1, -2)\}$$

**a.** Show and determine whether the set above is linearly dependent or independent.

**b.** Determine a basis that can be used to define the set above.`,
      given: [
        tex`$\mathbf{v}_1=(6,-2,4)$`,
        tex`$\mathbf{v}_2=(1,0,-2)$`,
        tex`$\mathbf{v}_3=(5,-1,-2)$`,
      ],
      asked: 'Linear independence status of $S$ (a) and a basis for $\\operatorname{span}(S)$ (b).',
      sourceNotes: [
        'From WF2102 Linear Algebra and Differential Equations (2024 to 2026 Curriculum); the printed photo header reads WF2101.',
      ],
      steps: [
        {
          id: 'wf24u4-s1',
          title: 'Form the vector matrix and apply ERO',
          content: tex`To test independence, we solve $c_1\mathbf{v}_1+c_2\mathbf{v}_2+c_3\mathbf{v}_3=\mathbf{0}$. Put the vectors in columns:
$$V=\begin{bmatrix}6&1&5\\-2&0&-1\\4&-2&-2\end{bmatrix}.$$
Swap $R_1$ and $R_2$, then multiply the new $R_1$ by $-1/2$:
$$\begin{bmatrix}1&0&1/2\\6&1&5\\4&-2&-2\end{bmatrix}.$$
Now apply $R_2\leftarrow R_2-6R_1$ and $R_3\leftarrow R_3-4R_1$:
$$\begin{bmatrix}1&0&1/2\\0&1&2\\0&-2&-4\end{bmatrix}.$$
Finally, $R_3\leftarrow R_3+2R_2$ gives
$$\operatorname{rref}(V)=\begin{bmatrix}1&0&1/2\\0&1&2\\0&0&0\end{bmatrix}.$$
There are two pivots for three vectors, so the vectors are linearly dependent.`,
          hint: 'ERO reveals rank, dependence relations, and pivot columns in one pass.',
          rationale: {
            whyThisMethod: 'ERO simultaneously gives the rank and the exact pivot columns needed for part (b).',
            commonPitfall: 'Stopping at the zero row without showing the explicit linear combination.',
          },
          checkpoint: {
            prompt: 'One zero row appears in the $3\\times 3$ reduced matrix. What does it mean?',
            options: [
              { id: 'a', label: 'Rank = 2 < 3, so the three vectors are linearly dependent.', feedback: 'Correct. Three vectors need rank 3 to be linearly independent.' },
              { id: 'b', label: 'They are linearly independent because two pivots exist.', feedback: 'Rank must equal the number of vectors (3) for independence.' },
            ],
          },
        },
        {
          id: 'wf24u4-s2',
          title: 'State the explicit linear dependence relation (Answer a)',
          content: tex`The reduced equations are $c_1+\frac12c_3=0$ and $c_2+2c_3=0$. Choose the free coefficient $c_3=2$ to obtain $c_1=-1$ and $c_2=-4$:
$$-\mathbf{v}_1-4\mathbf{v}_2+2\mathbf{v}_3=\mathbf{0}.$$
This nonzero set of coefficients proves dependence. Rearranging gives
$$\mathbf{v}_3=\frac12\mathbf{v}_1+2\mathbf{v}_2.$$
Check the vectors directly:
$$\tfrac12(6,-2,4)+2(1,0,-2)=(3,-1,2)+(2,0,-4)=(5,-1,-2).$$
The zero determinant gives a second check: $\det(V)=0$.`,
          hint: 'Verify $\\frac{1}{2}(6,-2,4) + 2(1,0,-2) = (5,-1,-2)$.',
          rationale: { whyThisMethod: 'Exhibiting a non-trivial combination proves linear dependence conclusively.', commonPitfall: tex`Check the signs when moving terms across the dependence equation.` },
        },
        {
          id: 'wf24u4-s3',
          title: 'Select a basis from the pivot columns (Answer b)',
          content: tex`The pivot columns are columns 1 and 2. Pick those columns from the **original** matrix:
$$\mathcal B=\{(6,-2,4),(1,0,-2)\}.$$
These two vectors are independent, and the relation in part (a) shows that they also generate the third vector. They form a basis of $\operatorname{span}(S)$, which has dimension $2$.

Another basis of the same plane is $\{(1,0,-2),(0,1,-8)\}$. You can obtain it from the nonzero rows of $\operatorname{rref}(V^T)$. It is not the column space of $\operatorname{rref}(V)$.`,
          hint: 'Always pick original vectors at pivot indices.',
          rationale: {
            whyThisMethod: 'ERO alters the column space, so original columns of $V$ must be used.',
            commonPitfall: 'Using $(1,0,0)$ and $(0,1,0)$ from the RREF matrix.',
          },
        },
      ],
      finalAnswer: tex`(a) **Linearly dependent** since $\mathbf{v}_3 = \frac{1}{2}\mathbf{v}_1 + 2\mathbf{v}_2$ ($\det(V)=0$, $\operatorname{rank}=2$). (b) Basis: $\mathcal{B} = \{(6,-2,4),\; (1,0,-2)\}$ (dimension 2).`,
      takeaway: 'Check the explicit linear combination directly to confirm your ERO arithmetic.',
    },
  },

  'alpd-m2': {
    'alpd-wf2102-uts24-q1': {
      title: 'Midterm 2024 No. 1: Linear system via ERO, LU decomposition, and determinant',
      source: 'WF2102 Linear Algebra and Differential Equations · Midterm 2024 No. 1',
      tags: ['WF2102', 'linear system', 'ERO', 'LU decomposition', 'determinant'],
      known: 'A $3\\times 3$ linear system with variable terms still present on the right-hand side.',
      assumptions: [
        'All variable terms are moved to the LHS first to form $A\\mathbf{x}=\\mathbf{b}$.',
        'Doolittle LU decomposition (unit diagonal in $L$) applies without row swaps because all pivots are nonzero.',
      ],
      statement: tex`Given the following system of linear equations (35%):
$$\begin{bmatrix}2 & -6 & 2\\ 2 & -4 & 5\\ 1 & -1 & -5\end{bmatrix}\begin{bmatrix}x_1\\ x_2\\ x_3\end{bmatrix} = \begin{bmatrix}2 - 2x_1\\ -1 + x_3\\ -3x_2\end{bmatrix}$$

**a.** Compute the solution using Elementary Row Operations (ERO).

**b.** Compute the solution using LU decomposition.

**c.** Compute the determinant of the coefficient matrix based on the procedure taken in (a).`,
      given: [
        tex`Equation 1: $2x_1-6x_2+2x_3=2-2x_1$`,
        tex`Equation 2: $2x_1-4x_2+5x_3=-1+x_3$`,
        tex`Equation 3: $x_1-x_2-5x_3=-3x_2$`,
      ],
      asked: 'Solution $(x_1, x_2, x_3)$ via ERO (a), via LU decomposition (b), and $\\det(A)$ from ERO (c).',
      sourceNotes: [
        'From WF2102 Linear Algebra and Differential Equations (2024 to 2026 Curriculum); printed header reads WF2101.',
      ],
      steps: [
        {
          id: 'wf24u1-s1',
          title: 'Rearrange the system into matrix form',
          content: tex`Before elimination, collect every unknown on the left:
- Equation 1: $(2+2)x_1-6x_2+2x_3=2$.
- Equation 2: $2x_1-4x_2+(5-1)x_3=-1$.
- Equation 3: $x_1+(-1+3)x_2-5x_3=0$.

Now the right-hand side contains constants only:

$$
A=\begin{bmatrix}4&-6&2\\2&-4&4\\1&2&-5\end{bmatrix},\qquad
\mathbf b=\begin{bmatrix}2\\-1\\0\end{bmatrix}.
$$

We use this collected matrix for all three parts.`,
          hint: 'Every variable term must reside in $A\\mathbf{x}$ before elimination.',
          rationale: {
            whyThisMethod: 'The printed matrix is not yet the true coefficient matrix because $x_1, x_2, x_3$ appear on the RHS.',
            commonPitfall: 'Running ERO directly on the uncollected matrix.',
          },
          checkpoint: {
            prompt: 'What is the mandatory first step before ERO and LU?',
            options: [
              { id: 'a', label: 'Move $-2x_1, +x_3, -3x_2$ to the LHS to build the true $A$.', feedback: 'Correct. $\\mathbf{b}$ must contain constants only.' },
              { id: 'b', label: 'Run ERO directly on the printed $3\\times 3$ matrix.', feedback: 'That ignores the variables on the RHS.' },
            ],
          },
        },
        {
          id: 'wf24u1-s2',
          title: 'Solve via Elementary Row Operations (Answer a)',
          content: tex`Start with the augmented matrix:
$$\left[\begin{array}{ccc|c}4&-6&2&2\\2&-4&4&-1\\1&2&-5&0\end{array}\right].$$
Apply $R_2\leftarrow R_2-\frac12R_1$ and $R_3\leftarrow R_3-\frac14R_1$:
$$\left[\begin{array}{ccc|c}4&-6&2&2\\0&-1&3&-2\\0&7/2&-11/2&-1/2\end{array}\right].$$
Then $R_3\leftarrow R_3+\frac72R_2$ gives
$$\left[\begin{array}{ccc|c}4&-6&2&2\\0&-1&3&-2\\0&0&5&-15/2\end{array}\right].$$
Work upward from the last row:
- $5x_3=-15/2$, so $x_3=-3/2$.
- $-x_2+3(-3/2)=-2$, so $x_2=-5/2$.
- $4x_1-6(-5/2)+2(-3/2)=2$, so $x_1=-5/2$.`,
          hint: 'Using pure row replacements prepares both $L$ and $\\det(A)$.',
          rationale: { whyThisMethod: 'No row swaps or scalings means multipliers go straight into $L$ and $\\det(A)=\\det(U)$.', commonPitfall: tex`The last pivot is $-11/2+(7/2)(3)=5$. Keep the right-hand column in the same row operations.` },
        },
        {
          id: 'wf24u1-s3',
          title: 'Form LU decomposition and solve (Answer b)',
          content: tex`Keep the elimination multipliers $\ell_{21}=1/2$, $\ell_{31}=1/4$, and $\ell_{32}=-7/2$. They give $A=LU$:

$$
L=\begin{bmatrix}1&0&0\\1/2&1&0\\1/4&-7/2&1\end{bmatrix},\qquad
U=\begin{bmatrix}4&-6&2\\0&-1&3\\0&0&5\end{bmatrix}.
$$

First solve $L\mathbf y=\mathbf b$:
- $y_1=2$.
- $\frac12(2)+y_2=-1$, so $y_2=-2$.
- $\frac14(2)-\frac72(-2)+y_3=0$, so $y_3=-15/2$.

Now solve $U\mathbf x=\mathbf y$:
$$5x_3=-15/2,\quad -x_2+3x_3=-2,\quad4x_1-6x_2+2x_3=2.$$
Back-substitution gives $(x_1,x_2,x_3)=(-5/2,-5/2,-3/2)$, matching part (a).`,
          hint: 'Remember $R_3 + \\frac{7}{2}R_2$ sets $\\ell_{32} = -\\frac{7}{2}$.',
          rationale: { whyThisMethod: 'Doolittle factorization reuses the exact multipliers from Gaussian elimination.', commonPitfall: tex`The operation $R_3\leftarrow R_3+(7/2)R_2$ gives the multiplier $\ell_{32}=-7/2$.` },
        },
        {
          id: 'wf24u1-s4',
          title: 'Compute the determinant from the triangular matrix (Answer c)',
          content: tex`Our row operations only added multiples of other rows. We did not swap or scale any rows, so they preserve the determinant:
$$\det(A)=\det(U)=u_{11}u_{22}u_{33}=(4)(-1)(5)=-20.$$
You can also check this from $A=LU$: the unit diagonal of $L$ gives $\det(L)=1$, so $\det(A)=\det(L)\det(U)=\det(U)$.`,
          hint: 'Product of diagonal entries of $U$.',
          rationale: { whyThisMethod: 'Row replacements preserve the determinant, and $\\det(L)=1$.', commonPitfall: tex`If you scale a row during elimination, account for that scaling when recovering the determinant.` },
        },
      ],
      finalAnswer: tex`(a) & (b) $x_1 = -\frac{5}{2} = -2.5$, $x_2 = -\frac{5}{2} = -2.5$, $x_3 = -\frac{3}{2} = -1.5$. (c) $\det(A) = -20$.`,
      takeaway: 'Clean forward elimination without swaps answers ERO, LU, and $\\det(A)$ in one unified workflow.',
    },
    'alpd-ms2102-uts23-q1': {
      title: 'MS2102 (2019 Curriculum) Midterm 2023 No. 1: Gaussian elimination on a stress system',
      source: 'MS2102 Basic Engineering Analysis (2019 Curriculum) · Midterm 2023 No. 1',
      tags: ['MS2102', '2019 Curriculum', 'linear system', 'Gaussian elimination', 'ERO'],
      known: 'Three structural stresses $T_1, T_2, T_3$ governed by a $3\\times 3$ linear system from MS2102 Basic Engineering Analysis (2019 Curriculum), Midterm 2023.',
      assumptions: ['Solved with exact fractions before rounding to 4 decimal places.'],
      statement: tex`**Source course:** MS2102 Basic Engineering Analysis (**2019 Curriculum**): Midterm 19 October 2023, No. 1 (20%).

In a structure, three stresses $T_1, T_2, T_3$ satisfy:
$$\begin{cases}5T_1 + 6T_2 + 5T_3 = 7.0\\ T_1 + 2T_2 + 4T_3 = 2.4\\ 4T_1 + 2T_2 = 4.0\end{cases}$$
Calculate $T_1, T_2,$ and $T_3$ using **Gaussian Elimination**.`,
      given: [
        tex`$5T_1+6T_2+5T_3=7.0$`,
        tex`$T_1+2T_2+4T_3=2.4$`,
        tex`$4T_1+2T_2+0T_3=4.0$`,
      ],
      asked: 'Values of $T_1, T_2, T_3$ via Gaussian Elimination.',
      sourceNotes: [
        'From equivalent 2019 Curriculum course MS2102 Basic Engineering Analysis, Midterm 2023. Problems 2 to 5 are outside the WF2102 syllabus and excluded.',
      ],
      steps: [
        {
          id: 'ms23u1-s1',
          title: 'Form the augmented matrix and choose a unit pivot',
          content: tex`The coefficient of $T_1$ is $1$ in the second equation, so use that row first. Swap $R_1$ and $R_2$ in the augmented matrix:
$$\left[\begin{array}{ccc|c}1&2&4&2.4\\5&6&5&7.0\\4&2&0&4.0\end{array}\right].$$
The unknown order stays $(T_1,T_2,T_3)$. Only the equation order changes.`,
          hint: 'A unit pivot avoids fractions in the first elimination stage.',
          rationale: { whyThisMethod: 'Simpler arithmetic lowers error risk during hand elimination.', commonPitfall: tex`Swap every entry in the row, including the right-hand side.` },
        },
        {
          id: 'ms23u1-s2',
          title: 'Forward elimination on columns 1 and 2',
          content: tex`Eliminate the first column with $R_2\leftarrow R_2-5R_1$ and $R_3\leftarrow R_3-4R_1$:
$$\left[\begin{array}{ccc|c}1&2&4&2.4\\0&-4&-15&-5.0\\0&-6&-16&-5.6\end{array}\right].$$
The multiplier for the next pivot is $(-6)/(-4)=3/2$. Apply $R_3\leftarrow R_3-\frac32R_2$:
$$\left[\begin{array}{ccc|c}1&2&4&2.4\\0&-4&-15&-5.0\\0&0&13/2&19/10\end{array}\right].$$
Now the last row contains only $T_3$, so we can solve upward.`,
          hint: 'Check $-16 - \\frac{3}{2}(-15) = \\frac{13}{2}$.',
          rationale: { whyThisMethod: 'Upper-triangular form isolates $T_3$ immediately.', commonPitfall: tex`The last pivot is $-16-(3/2)(-15)=13/2$.` },
        },
        {
          id: 'ms23u1-s3',
          title: 'Back-substitution and check',
          content: tex`Use the last row first:
$$\frac{13}2T_3=\frac{19}{10},\qquad T_3=\frac{19}{65}.$$
Insert that value in the second row:
$$-4T_2-15\left(\frac{19}{65}\right)=-5,\qquad -4T_2=-\frac8{13},\qquad T_2=\frac2{13}.$$
Then the first row gives
$$T_1=\frac{12}5-2\left(\frac2{13}\right)-4\left(\frac{19}{65}\right)=\frac{12}{13}.$$
Thus $(T_1,T_2,T_3)\approx(0.9231,0.1538,0.2923)$. As a check, the original third equation gives $4(12/13)+2(2/13)=4$.`,
          hint: 'Keep exact fractions until the final rounding.',
          rationale: { whyThisMethod: 'Exact fractions avoid rounding drift during back-substitution.', commonPitfall: tex`Keep $T_3=19/65$ exact during substitution; early rounding shifts the other stresses.` },
        },
      ],
      finalAnswer: tex`$T_1 = \frac{12}{13} \approx 0.9231$, $T_2 = \frac{2}{13} \approx 0.1538$, $T_3 = \frac{19}{65} \approx 0.2923$.`,
      takeaway: 'Swapping to a unit pivot simplifies Gaussian elimination significantly.',
    },
  },

  'alpd-m3': {
    'alpd-wf2102-uts24-q3': {
      title: 'Midterm 2024 No. 3: s-parameterized linear system via Cramer’s Rule',
      source: 'WF2102 Linear Algebra and Differential Equations · Midterm 2024 No. 3',
      tags: ['WF2102', 'determinant', 'Cramer', 'symbolic system'],
      known: 'Two $s$-domain linear equations relating $(X_1, X_2)$ to $(F_1, F_2)$.',
      assumptions: [
        tex`The determinant $\Delta(s)=-2(s+2)(s^2-2s+3)$ must be nonzero for a unique solution.`,
        tex`We evaluate $X_2/F_1$ with the other input set to $F_2=0$.`,
      ],
      statement: tex`Observe the following system of linear equations (15%):
$$(s + 2)X_1 + 2sX_2 = F_1,\qquad (s^2 - 4)X_1 - 6X_2 = F_2$$

**a.** Determine $X_1$ and $X_2$ as functions of $F_1$ and $F_2$.

**b.** Determine the function $X_2 / F_1$.`,
      given: [
        tex`$(s+2)X_1+2sX_2=F_1$`,
        tex`$(s^2-4)X_1-6X_2=F_2$`,
      ],
      asked: '$X_1(F_1, F_2)$ and $X_2(F_1, F_2)$ (a), and $X_2/F_1$ (b).',
      sourceNotes: ['From WF2102 Linear Algebra and Differential Equations (2024 to 2026 Curriculum); printed header reads WF2101.'],
      steps: [
        {
          id: 'wf24u3-s1',
          title: 'Compute and factor the main determinant',
          content: tex`Write the coefficient matrix, then factor $s^2-4$:
$$A(s)=\begin{bmatrix}s+2&2s\\s^2-4&-6\end{bmatrix},\qquad s^2-4=(s-2)(s+2).$$
Its determinant is

$$
\begin{aligned}
\Delta(s)&=-6(s+2)-2s(s^2-4)\\
&=-2(s+2)\big[3+s(s-2)\big]\\
&=-2(s+2)(s^2-2s+3)=-2(s^3-s+6).
\end{aligned}
$$

Cramer's rule gives a unique solution when $\Delta(s)\ne0$.`,
          hint: 'Factoring $(s+2)$ early simplifies cancellation.',
          rationale: { whyThisMethod: 'Reveals the common factor $(s+2)$ directly.', commonPitfall: tex`Factor $s^2-4=(s-2)(s+2)$ before simplifying the determinant.` },
        },
        {
          id: 'wf24u3-s2',
          title: 'Apply Cramer’s rule to both unknowns (Answer a)',
          content: tex`Replace one coefficient column at a time with the right-hand side:
$$\Delta_1=\det\begin{bmatrix}F_1&2s\\F_2&-6\end{bmatrix}=-2(3F_1+sF_2),$$
$$\Delta_2=\det\begin{bmatrix}s+2&F_1\\(s-2)(s+2)&F_2\end{bmatrix}=(s+2)[F_2-(s-2)F_1].$$
Now divide by the main determinant:
$$X_1=\frac{\Delta_1}{\Delta}=\frac{3F_1+sF_2}{s^3-s+6},$$
$$X_2=\frac{\Delta_2}{\Delta}=\frac{(s-2)F_1-F_2}{2(s^2-2s+3)}.$$
We canceled $s+2$ in the second expression under the existing condition $\Delta(s)\ne0$.`,
          hint: 'Cancel $(s+2)$ in $X_2$ for $s \\neq -2$.',
          rationale: { whyThisMethod: 'Cramer yields both rational expressions directly.', commonPitfall: tex`Dividing by the negative factor $-2$ changes both numerator signs.` },
        },
        {
          id: 'wf24u3-s3',
          title: 'Find the output-to-input ratio (Answer b)',
          content: tex`The ratio measures the output caused by input $F_1$ alone, so set $F_2=0$:

$$
X_2=\frac{s-2}{2(s^2-2s+3)}F_1,\qquad
\frac{X_2}{F_1}=\frac{s-2}{2(s^2-2s+3)}.
$$

The derivation uses the nonzero-determinant condition. For complex $s$, the excluded values are $s=-2$ and $s=1\pm i\sqrt2$.`,
          hint: 'Transfer function uses single input $F_1$ with $F_2=0$.',
          rationale: { whyThisMethod: 'Standard single-input transfer function definition.', commonPitfall: tex`Set $F_2=0$ and retain the nonzero-determinant condition used in deriving the ratio.` },
        },
      ],
      finalAnswer: tex`(a) $X_1 = \frac{3F_1 + sF_2}{s^3 - s + 6}$, $X_2 = \frac{(s-2)F_1 - F_2}{2(s^2 - 2s + 3)}$; (b) $\frac{X_2}{F_1} = \frac{s-2}{2(s^2-2s+3)}$. These results use $\Delta(s)\ne0$; for the ratio in (b), set $F_2=0$.`,
      takeaway: 'Cramer’s Rule paired with factoring is ideal for $2\\times 2$ Laplace-domain linear systems.',
    },
  },

  'alpd-m6': {
    'alpd-wf2102-uts24-q2': {
      title: 'Midterm 2024 No. 2: Quadratic form, symmetrization, eigenpairs, and diagonalization',
      source: 'WF2102 Linear Algebra and Differential Equations · Midterm 2024 No. 2',
      tags: ['WF2102', 'quadratic form', 'eigenvalue', 'diagonalization'],
      known: 'Quadratic form $Q(\\vec{x}) = \\vec{x}^T A \\vec{x}$ with non-symmetric $3\\times 3$ matrix $A$ and hint $\\lambda_1 \\approx -6.08$.',
      assumptions: [
        tex`The symmetric matrix $B=(A+A^T)/2$ gives the same quadratic form.`,
        tex`We normalize the eigenvectors, so the exact matrix $P$ is orthogonal: $P^{-1}=P^T$ and $\vec{y}=P^T\vec{x}$.`,
      ],
      statement: tex`Consider $Q(\vec{x}) = \vec{x}^T A \vec{x}$ where $A = \begin{bmatrix}4 & -1 & -2\\ 5 & -5 & 2\\ 2 & 4 & 7\end{bmatrix}$ (35%):

**a.** Determine the quadratic formulation $Q(x)$.

**b.** For the symmetric matrix $B$ giving the same $Q(x) = x^T B x$, determine the eigenvalues and eigenvectors of $B$ (one eigenvalue is $-6.08$).

**c.** Diagonalize $B$, show the coordinate transformation, and write $Q(\vec{y}) = \vec{y}^T D \vec{y}$.

**d.** Compute $Q(x)$ for $\vec{x} = [3, 0, -1]^T$ and show the same value using $Q(y)$.`,
      given: [
        tex`$A=\begin{bmatrix}4&-1&-2\\5&-5&2\\2&4&7\end{bmatrix}$`,
        tex`Exam hint: one eigenvalue of $B$ is $\lambda_1\approx-6.08$`,
        tex`Evaluation point: $\vec{x}=[3,0,-1]^T$`,
      ],
      asked: '$Q(x)$ (a), symmetric $B$ with eigenpairs (b), diagonalization and $Q(y)$ (c), and verification at $[3,0,-1]^T$ (d).',
      sourceNotes: [
        'From WF2102 Linear Algebra and Differential Equations (2024 to 2026 Curriculum); printed header reads WF2101.',
        'The hint $-6.08$ is rounded. The root is $\\lambda_1\\approx-6.08448633$. Eigenvalues and eigenvectors are displayed to four decimals; use unrounded values to check exact identities.',
      ],
      steps: [
        {
          id: 'wf24u2-s1',
          title: 'Expand the quadratic form and form its symmetric matrix (Answer a)',
          content: tex`In $\vec{x}^TA\vec{x}$, each pair of off-diagonal entries contributes to the same cross term:
$$Q(\vec{x})=4x_1^2+(-1+5)x_1x_2+(-2+2)x_1x_3-5x_2^2+(2+4)x_2x_3+7x_3^2.$$
Combining terms gives
$$Q(\vec{x})=4x_1^2-5x_2^2+7x_3^2+4x_1x_2+6x_2x_3.$$
The symmetric matrix splits each cross-term coefficient equally:
$$B=\frac{A+A^T}{2}=\begin{bmatrix}4&2&0\\2&-5&3\\0&3&7\end{bmatrix}.$$
Both $A$ and $B$ give the same scalar value for every vector $\vec{x}$.`,
          hint: 'Note $b_{13} = b_{31} = \\frac{-2+2}{2} = 0$.',
          rationale: { whyThisMethod: 'Symmetrization preserves $Q(\\vec{x})$ while guaranteeing orthogonal diagonalization.', commonPitfall: tex`The cross-term coefficient $4$ splits between $b_{12}$ and $b_{21}$, so each entry is $2$.` },
        },
        {
          id: 'wf24u2-s2',
          title: 'Compute all eigenvalues of B (Answer b)',
          content: tex`Expand the characteristic determinant along the first row:
$$\det(B-\lambda I)=(4-\lambda)[(-5-\lambda)(7-\lambda)-9]-4(7-\lambda).$$
Setting it to zero and multiplying by $-1$ gives
$$p(\lambda)=\lambda^3-6\lambda^2-40\lambda+204=0.$$
The hint $-6.08$ has only two decimals. To obtain four-decimal results, refine it with
$$\lambda_{\text{new}}=\lambda_{\text{old}}-\frac{p(\lambda_{\text{old}})}{3\lambda_{\text{old}}^2-12\lambda_{\text{old}}-40}.$$
Two updates from $-6.08$ give $\lambda_1\approx-6.08448633$. Dividing by the unrounded root gives a quadratic with coefficients approximately $1$, $-12.08448633$, and $33.52789190$. Its roots are
$$\lambda_2\approx4.31574076,\qquad\lambda_3\approx7.76874558.$$
The exact roots sum to $6$ and multiply to $-204$. Four-decimal values instead give $5.9999$ and about $-203.9973$, which reflect rounding.`,
          hint: 'Refine the rounded hint before dividing the cubic, then retain extra digits during the calculation.',
          rationale: { whyThisMethod: 'Synthetic division plus trace/determinant checks keep the arithmetic verified.', commonPitfall: tex`Treat the hint $-6.08$ as rounded. Direct division by that rounded value leaves a remainder.` },
        },
        {
          id: 'wf24u2-s3',
          title: 'Normalize eigenvectors and change coordinates (Answers b and c)',
          content: tex`From rows 1 and 3 of $(B-\lambda_i I)\mathbf v_i=\mathbf0$, we get
$$v_1=\frac{2}{\lambda_i-4}v_2,\qquad v_3=\frac{3}{\lambda_i-7}v_2.$$
Choose a nonzero $v_2$, then divide each vector by its length. One set of unit eigenvectors is

$$
\hat{\mathbf v}_1\approx\begin{bmatrix}0.1898\\-0.9570\\0.2194\end{bmatrix},\quad
\hat{\mathbf v}_2\approx\begin{bmatrix}0.9731\\0.1536\\-0.1717\end{bmatrix},\quad
\hat{\mathbf v}_3\approx\begin{bmatrix}0.1306\\0.2461\\0.9604\end{bmatrix}.
$$

Set $P=[\hat{\mathbf v}_1\;\hat{\mathbf v}_2\;\hat{\mathbf v}_3]$ and $D=\operatorname{diag}(\lambda_1,\lambda_2,\lambda_3)$. The exact vectors give $P^TP=I$ and $B=PDP^T$; the displayed vectors approximate these identities.

With $\vec{x}=P\vec{y}$, we have $\vec{y}=P^T\vec{x}$ and
$$Q(\vec{y})=\vec{y}^TD\vec{y}\approx-6.0845y_1^2+4.3157y_2^2+7.7687y_3^2.$$`,
          hint: 'Normalize each eigenvector so $P^{-1} = P^T$.',
          rationale: { whyThisMethod: 'Orthogonal $P$ eliminates all cross terms cleanly.', commonPitfall: tex`Normalize eigenvectors before using $P^T$ as the inverse; rounded entries only approximate orthogonality.` },
        },
        {
          id: 'wf24u2-s4',
          title: 'Check the quadratic value in both coordinate systems (Answer d)',
          content: tex`At $\vec{x}=[3,0,-1]^T$, direct substitution gives the exact value
$$Q(\vec{x})=4(3)^2+7(-1)^2=43.$$
Using the four-decimal vectors for $\vec{y}=P^T\vec{x}$ gives
$$y_1\approx0.1898(3)-0.2194=0.3500,$$

$$
y_2\approx0.9731(3)+0.1717=3.0910,\qquad
y_3\approx0.1306(3)-0.9604=-0.5686.
$$

The rounded calculation is
$$Q(\vec{y})\approx-6.0845(0.3500)^2+4.3157(3.0910)^2+7.7687(-0.5686)^2\approx42.9997.$$
The exact equality follows from the coordinate change:
$$\vec{x}^TB\vec{x}=(P\vec{y})^TB(P\vec{y})=\vec{y}^TD\vec{y}=43.$$
The small numerical difference comes from rounding, not a change in the quadratic value.`,
          hint: 'Use $\\vec{y} = P^T\\vec{x}$, not $P\\vec{x}$.',
          rationale: { whyThisMethod: 'The quadratic-value check helps find sign and column-order errors. Also check each eigenpair and the orthogonality of $P$.', commonPitfall: tex`Use $\vec{y}=P^T\vec{x}$. Compare rounded results with a tolerance, not exact equality.` },
        },
      ],
      finalAnswer: tex`(a) $Q(\vec{x})=4x_1^2-5x_2^2+7x_3^2+4x_1x_2+6x_2x_3$; (b) $\lambda \approx \{-6.0845, 4.3157, 7.7687\}$; (c) $Q(\vec{y})\approx-6.0845y_1^2+4.3157y_2^2+7.7687y_3^2$; (d) $Q(\vec{x})=Q(\vec{y})=43$.`,
      takeaway: 'The coordinate change replaces the coefficient matrix $B$ with $D$ while preserving the scalar value: $\\vec{x}^TB\\vec{x}=\\vec{y}^TD\\vec{y}$.',
    },
  },

  'alpd-m7': {
    'alpd-wf2102-uas25-q1': {
      title: 'Final 2025 No. 1: Integrating factor, undetermined coefficients, and variation of parameters',
      source: 'WF2102 Linear Algebra and Differential Equations · Final 2025 No. 1',
      tags: ['WF2102', 'single ODE', 'integrating factor', 'undetermined coefficients', 'variation of parameters'],
      known: 'Three single-ODE IVPs requiring three specific analytical methods.',
      assumptions: ['Solutions evaluated for $t \\ge 0$ satisfying all initial conditions.'],
      statement: tex`Compute the solutions using the suggested methods (30%):

**a.** $\dfrac{dy}{dt} + 3y = 9t,\; y(0) = 2$ *(integrating factor)*

**b.** $\dfrac{d^2y}{dt^2} + 5\dfrac{dy}{dt} - 14y = e^{2t},\; y(0)=1,\; y'(0)=2$ *(undetermined coefficients)*

**c.** $\dfrac{d^2y}{dt^2} + 9y = 2t,\; y(0)=0,\; y'(0)=1$ *(variation of parameters)*`,
      given: [
        tex`(a) $y'+3y=9t$, $y(0)=2$`,
        tex`(b) $y''+5y'-14y=e^{2t}$, $y(0)=1$, $y'(0)=2$`,
        tex`(c) $y''+9y=2t$, $y(0)=0$, $y'(0)=1$`,
      ],
      asked: 'Exact $y(t)$ for parts (a), (b), and (c).',
      sourceNotes: ['From WF2102 Linear Algebra and Differential Equations (2024 to 2026 Curriculum).'],
      steps: [
        {
          id: 'wf25f1-s1',
          title: 'Part (a): Apply the integrating factor',
          content: tex`We want the left side to become a derivative of a product. Choose the integrating factor $\mu(t)=e^{\int3\,dt}=e^{3t}$:
$$\frac{d}{dt}(e^{3t}y)=9te^{3t}.$$
Integrate the right side by parts with $u = 9t \implies du = 9\,dt$ and $dv = e^{3t}\,dt \implies v = \frac{1}{3}e^{3t}$:
$$\int 9te^{3t}\,dt = uv - \int v\,du = 3te^{3t} - \int 3e^{3t}\,dt = (3t-1)e^{3t}+C.$$
Divide both sides by $e^{3t}$:
$$y(t)=3t-1+Ce^{-3t}.$$
Now $y(0)=2$ means $-1+C=2$, so $C=3$ and
$$y(t)=3t-1+3e^{-3t}.$$`,
          hint: 'Integrate $9te^{3t}$ by parts with $u=9t$ and $dv=e^{3t}\\,dt$.',
          rationale: { whyThisMethod: 'Collapses the LHS into a single exact derivative.', commonPitfall: tex`Divide the integration constant by $e^{3t}$ as well, giving $Ce^{-3t}$.` },
        },
        {
          id: 'wf25f1-s2',
          title: 'Part (b): Undetermined coefficients (modification rule)',
          content: tex`The characteristic equation factors as $(r+7)(r-2)=0$, so $y_h=C_1e^{-7t}+C_2e^{2t}$.
The forcing $e^{2t}$ is already a homogeneous solution. Multiply the trial by $t$: $y_p=Ate^{2t}$.
$$y_p'=A(1+2t)e^{2t},\qquad y_p''=A(4+4t)e^{2t}.$$
Substitution gives
$$A[(4+4t)+5(1+2t)-14t]e^{2t}=e^{2t},\quad9A=1.$$
Thus $A=1/9$. Apply the initial conditions to $y_h+y_p$:
$$C_1+C_2=1 \implies C_2 = 1-C_1,\qquad -7C_1+2C_2+\frac19=2 \implies -7C_1+2C_2=\frac{17}{9}.$$
Substitute $C_2 = 1 - C_1$ into the second equation:
$$-7C_1 + 2(1-C_1) = \frac{17}{9} \implies -9C_1 = \frac{17}{9} - \frac{18}{9} = -\frac{1}{9} \implies C_1=\frac{1}{81}.$$
Hence $C_2 = 1 - \frac{1}{81} = \frac{80}{81}$, giving:
$$y(t)=\frac1{81}e^{-7t}+\frac{80}{81}e^{2t}+\frac19te^{2t}.$$`,
          hint: 'Multiply by $t$ because $r=2$ is a characteristic root.',
          rationale: { whyThisMethod: 'Modification rule resolves overlap with $y_h$.', commonPitfall: tex`The term $(1/9)te^{2t}$ contributes $1/9$ to $y'(0)$.` },
          checkpoint: {
            prompt: 'Why does $y_p = Ae^{2t}$ fail in part (b)?',
            options: [
              { id: 'a', label: '$e^{2t}$ is already a homogeneous solution, giving $0 = e^{2t}$.', feedback: 'Correct. Multiply by $t$ to get $Ate^{2t}$.' },
              { id: 'b', label: 'Because the constant term $-14$ is negative.', feedback: 'Sign of $-14$ is unrelated; overlap with $y_h$ is the cause.' },
            ],
          },
        },
        {
          id: 'wf25f1-s3',
          title: 'Part (c): Apply variation of parameters',
          content: tex`The homogeneous basis is $y_1=\cos(3t)$ and $y_2=\sin(3t)$. Its Wronskian is
$$W=\det\begin{bmatrix}\cos3t&\sin3t\\-3\sin3t&3\cos3t\end{bmatrix}=3.$$
For variation of parameters, set $y_p=u_1y_1+u_2y_2$ and integrate each term by parts with $u=t \implies du=dt$:
- For $u_1=-\frac{2}{3}\int t\sin3t\,dt$, take $dv=\sin3t\,dt \implies v=-\frac{1}{3}\cos3t$:
$$u_1=-\frac{2}{3}\left[-\frac{t}{3}\cos3t+\frac{1}{3}\int\cos3t\,dt\right]=\frac29t\cos3t-\frac2{27}\sin3t.$$
- For $u_2=\frac{2}{3}\int t\cos3t\,dt$, take $dv=\cos3t\,dt \implies v=\frac{1}{3}\sin3t$:
$$u_2=\frac{2}{3}\left[\frac{t}{3}\sin3t-\frac{1}{3}\int\sin3t\,dt\right]=\frac29t\sin3t+\frac2{27}\cos3t.$$
Now multiply by the basis functions. The mixed sine-cosine terms cancel:
$$y_p=\frac29t(\cos^23t+\sin^23t)=\frac29t.$$
The total solution is $y=C_1\cos3t+C_2\sin3t+\frac29t$. Applying $y(0)=0$ gives $C_1=0$; applying $y'(0)=1$ gives $3C_2+2/9=1 \implies 3C_2=7/9 \implies C_2=7/27$:
$$y(t)=\frac29t+\frac7{27}\sin(3t).$$`,
          hint: 'Watch the factor $3$ when differentiating $\\sin(3t)$.',
          rationale: { whyThisMethod: 'Required by the problem statement and reduces cleanly via trig identity.', commonPitfall: tex`Differentiating $\sin(3t)$ introduces a factor $3$ in both the Wronskian and the initial derivative.` },
        },
      ],
      visualizationPlot: {
        title: 'Exact solution curves y(t) for parts (a) and (c)',
        xLabel: 't',
        curves: [
          { label: '(a) y(t) = 3t - 1 + 3e^(-3t)' },
          { label: '(c) y(t) = (2/9)t + (7/27)sin(3t)' },
        ],
        explanation: 'Compares the exact solution of part (a), which approaches $3t-1$ as $3e^{-3t}$ decays, with part (c), which oscillates around $\\frac{2}{9}t$ starting from $y(0)=0, y\'(0)=1$.',
      },
      finalAnswer: tex`(a) $y(t)=3t-1+3e^{-3t}$; (b) $y(t)=\frac{1}{81}e^{-7t}+\frac{80}{81}e^{2t}+\frac{1}{9}te^{2t}$; (c) $y(t)=\frac{2}{9}t+\frac{7}{27}\sin(3t)$.`,
      takeaway: 'Verify $y(0)$ and $y\'(0)$ on every final expression to catch fraction errors.',
    },
    'alpd-wf2102-uas25-q2': {
      title: 'Final 2025 No. 2: Laplace transform and candidate solution',
      source: 'WF2102 Linear Algebra and Differential Equations · Final 2025 No. 2',
      tags: ['WF2102', 'Laplace transform', 'candidate solution', 'second-order ODE'],
      known: 'Two complex-root second-order IVPs with constant forcing.',
      assumptions: ['Uses standard Laplace pairs from page 2 of the WF2102 Final 2025 paper.'],
      statement: tex`Solve using the suggested methods (20%):

**a.** $\ddot{x} + 4\dot{x} + 5x = 8;\; x(0)=10,\; \dot{x}(0)=4$ *(Laplace transform)*

**b.** $\ddot{x} - 2\dot{x} + 10x = 5;\; x(0)=1,\; \dot{x}(0)=1$ *(candidate of solution)*`,
      given: [
        tex`(a) $\ddot{x}+4\dot{x}+5x=8$, $x(0)=10$, $\dot{x}(0)=4$`,
        tex`(b) $\ddot{x}-2\dot{x}+10x=5$, $x(0)=1$, $\dot{x}(0)=1$`,
      ],
      asked: '$x(t)$ via Laplace transform (a) and candidate solution (b).',
      sourceNotes: ['From WF2102 Linear Algebra and Differential Equations (2024 to 2026 Curriculum). Page 2 provides Laplace Tables 3.3.1 & 3.3.2.'],
      steps: [
        {
          id: 'wf25f2-s1',
          title: 'Part (a): Laplace transform and partial fractions',
          content: tex`Include both initial conditions in the Laplace derivative rules:
$$(s^2X-10s-4)+4(sX-10)+5X=\frac8s.$$
Collect $X$:
$$(s^2+4s+5)X=10s+44+\frac8s.$$
For partial fractions, write

$$
X=\frac{10s^2+44s+8}{s(s^2+4s+5)}
=\frac As+\frac{Bs+C}{s^2+4s+5}.
$$

Matching numerator coefficients gives $5A=8$, $A+B=10$, and $4A+C=44$. Therefore
$$A=\frac85,\qquad B=\frac{42}5,\qquad C=\frac{188}5.$$`,
          hint: 'Include $-4x(0) = -40$ from $4\\dot{x}$.',
          rationale: { whyThisMethod: 'Laplace combines initial-value and forced responses in one rational function.', commonPitfall: tex`The transform of $4\dot{x}$ contributes $-4x(0)=-40$.` },
        },
        {
          id: 'wf25f2-s2',
          title: 'Part (a): Complete the square and invert',
          content: tex`Complete the square: $s^2+4s+5=(s+2)^2+1$. Rewrite the numerator using the same shift:
$$\frac{42}5s+\frac{188}5=\frac{42}5(s+2)+\frac{104}5.$$
We can now read the three inverse transforms:
$$X=\frac85\frac1s+\frac{42}5\frac{s+2}{(s+2)^2+1}+\frac{104}5\frac1{(s+2)^2+1},$$
$$x(t)=\frac85+e^{-2t}\left(\frac{42}5\cos t+\frac{104}5\sin t\right).$$
Check $x(0)=(8+42)/5=10$ and $\dot{x}(0)=-2(42/5)+104/5=4$. Substitution into the ODE also gives the forcing $8$.`,
          hint: 'Check $x(0)=10$ and $\\dot{x}(0)=4$.',
          rationale: { whyThisMethod: 'Matches standard damped cosine/sine Laplace pairs directly.', commonPitfall: tex`Rewrite $Bs+C=B(s+2)+(C-2B)$ before using the shifted transform pairs.` },
        },
        {
          id: 'wf25f2-s3',
          title: 'Part (b): Find a candidate solution',
          content: tex`Try $x=e^{rt}$ for the homogeneous equation:
$$r^2-2r+10=0,\qquad r=1\pm3i.$$
Thus $x_h=e^t(C_1\cos3t+C_2\sin3t)$. For constant forcing $5$, try a constant $x_p=K$. Substitution gives $10K=5$, so $K=1/2$.

Now use the initial conditions:
$$x(0)=\frac12+C_1=1,\qquad\dot{x}(0)=C_1+3C_2=1.$$
Hence $C_1=1/2$ and $C_2=1/6$:
$$x(t)=\frac12+e^t\left(\frac12\cos3t+\frac16\sin3t\right).$$`,
          hint: 'Use the product rule when computing $\\dot{x}(0) = C_1 + 3C_2$.',
          rationale: { whyThisMethod: 'Fastest direct method for constant forcing.', commonPitfall: tex`The product rule gives $\dot{x}(0)=C_1+3C_2$, not just $3C_2$.` },
        },
      ],
      finalAnswer: tex`(a) $x(t) = \frac{8}{5} + e^{-2t}\left(\frac{42}{5}\cos t + \frac{104}{5}\sin t\right)$; (b) $x(t) = \frac{1}{2} + e^t\left(\frac{1}{2}\cos 3t + \frac{1}{6}\sin 3t\right)$.`,
      takeaway: 'Check the initial values to verify the constants, then substitute the solution into the ODE to check the full equation.',
    },
    'alpd-ms2102-uas23-q1': {
      title: 'MS2102 (2019 Curriculum) Final 2023 No. 1: Repeated-root second-order ODE',
      source: 'MS2102 Basic Engineering Analysis (2019 Curriculum) · Final 2023 No. 1',
      tags: ['MS2102', '2019 Curriculum', 'single ODE', 'undetermined coefficients', 'repeated root'],
      known: 'IVP $\\ddot{x} + 6\\dot{x} + 9x = 4e^{-3t}$ with $x(0) = \\dot{x}(0) = 0$ (no Laplace allowed).',
      assumptions: ['Solved via undetermined coefficients with multiplicity-2 modification.'],
      statement: tex`**Source course:** MS2102 Basic Engineering Analysis (**2019 Curriculum**): Final 6 December 2023, No. 1 (20%).

Solve without Laplace transform: $\ddot{x} + 6\dot{x} + 9x = 4e^{-3t}$, $x(0) = \dot{x}(0) = 0$.`,
      given: [
        tex`$\ddot{x}+6\dot{x}+9x=4e^{-3t}$`,
        tex`$x(0)=0,\quad\dot{x}(0)=0$`,
      ],
      asked: 'Exact $x(t)$ without Laplace transform.',
      sourceNotes: ['From equivalent 2019 Curriculum course MS2102 Basic Engineering Analysis, Final 2023. Problems 3 to 4 (Fourier Series, PDE) are excluded.'],
      steps: [
        {
          id: 'ms23f1-s1',
          title: 'Find the homogeneous solution for a repeated root',
          content: tex`Try $x=e^{rt}$ in the homogeneous equation:
$$r^2+6r+9=(r+3)^2=0.$$
The root $r=-3$ occurs twice. Two independent solutions are $e^{-3t}$ and $te^{-3t}$, giving
$$x_h(t)=(C_1+C_2t)e^{-3t}.$$
The extra factor $t$ keeps the second function independent of the first.`,
          hint: 'Double root requires $t e^{-3t}$.',
          rationale: { whyThisMethod: 'Standard basis for repeated real characteristic roots.', commonPitfall: tex`Two copies of $e^{-3t}$ do not form two independent solutions. Include $te^{-3t}$.` },
        },
        {
          id: 'ms23f1-s2',
          title: 'Adjust the trial solution for a repeated root',
          content: tex`Both $e^{-3t}$ and $te^{-3t}$ already lie in $x_h$, so try $x_p=At^2e^{-3t}$.

$$
\dot{x}_p=A(2t-3t^2)e^{-3t},\qquad
\ddot{x}_p=A(2-12t+9t^2)e^{-3t}.
$$

Substitute these expressions:

$$
\ddot{x}_p+6\dot{x}_p+9x_p
=A[(2-12t+9t^2)+6(2t-3t^2)+9t^2]e^{-3t}.
$$

The terms containing $t$ and $t^2$ cancel, leaving $2Ae^{-3t}=4e^{-3t}$. Hence $A=2$.`,
          hint: 'Both $e^{-3t}$ and $te^{-3t}$ lie in $x_h$.',
          rationale: { whyThisMethod: 'Multiplying by $t^2$ clears both homogeneous modes.', commonPitfall: tex`The trial $Ate^{-3t}$ still belongs to the homogeneous solution and gives a zero left-hand side.` },
          checkpoint: {
            prompt: 'Why must $x_p$ be multiplied by $t^2$?',
            options: [
              { id: 'a', label: '$r=-3$ has multiplicity 2, so $e^{-3t}$ and $te^{-3t}$ are already in $x_h$.', feedback: 'Correct.' },
              { id: 'b', label: 'All second-order ODE guesses use $t^2$.', feedback: 'Only when the forcing exponent matches a double root.' },
            ],
          },
        },
        {
          id: 'ms23f1-s3',
          title: 'Apply initial conditions to the total solution',
          content: tex`The total solution is $x=(C_1+C_2t+2t^2)e^{-3t}$. The condition $x(0)=0$ gives $C_1=0$.
With that value,
$$\dot{x}=(C_2+4t-3C_2t-6t^2)e^{-3t}.$$
Now $\dot{x}(0)=0$ gives $C_2=0$, so
$$x(t)=2t^2e^{-3t}.$$
Its initial value and initial derivative both vanish. Substitution into the ODE gives the required forcing $4e^{-3t}$.`,
          hint: 'Verify $x(0)=0$ and $\\dot{x}(0)=0$.',
          rationale: { whyThisMethod: 'Zero initial conditions kill both homogeneous terms here.', commonPitfall: tex`Check the derivative at $t=0$ after finding the constants.` },
        },
      ],
      finalAnswer: tex`$x(t) = 2t^2 e^{-3t}$.`,
      takeaway: 'A forcing exponential matching a double root always escalates the guess to $At^2 e^{rt}$.',
    },
    'alpd-ms2102-uas23-q2': {
      title: 'MS2102 (2019 Curriculum) Final 2023 No. 2: Piecewise Laplace transform & first-order ODE',
      source: 'MS2102 Basic Engineering Analysis (2019 Curriculum) · Final 2023 No. 2',
      tags: ['MS2102', '2019 Curriculum', 'Laplace transform', 'piecewise function'],
      known: 'Part (a): truncated ramp $x(t) = 5+t$ on $[0,5]$ and $0$ for $t>5$; part (b): $\\dot{x}+6x=5, x(0)=0$.',
      assumptions: ['Laplace integral evaluated for $s > 0$.'],
      statement: tex`**Source course:** MS2102 Basic Engineering Analysis (**2019 Curriculum**): Final 6 December 2023, No. 2 (25%).

**a.** Find the Laplace transform of $x(t)$ given by the line from $(0,5)$ to $(5,10)$ on $0\le t\le 5$, and $0$ for $t > 5$.

**b.** Using Laplace transform, solve $\dot{x} + 6x = 5$, $x(0) = 0$.`,
      given: [
        tex`(a) $x(t)=5+t$ for $0\le t\le5$, and $x(t)=0$ for $t>5$`,
        tex`(b) $\dot{x}+6x=5$, $x(0)=0$`,
      ],
      asked: '$X(s)$ for the piecewise signal (a) and $x(t)$ via Laplace (b).',
      sourceNotes: [
        'On the paper, the printed time allowance is struck out and marked 22. An initial-condition term between two equals signs in part b is also struck out; the paper still gives $x(0)=0$.','From equivalent 2019 Curriculum course MS2102 Basic Engineering Analysis, Final 2023.'],
      steps: [
        {
          id: 'ms23f2-s1',
          title: 'Part (a): Evaluate the Laplace integral',
          content: tex`The line's slope is $(10-5)/(5-0)=1$, so $x(t)=5+t$ on $[0,5]$. Outside that interval, the function vanishes.
The Laplace integral therefore ends at $5$:

$$
X(s)=\int_0^5(5+t)e^{-st}\,dt
=\left[-\frac{5+t}{s}e^{-st}-\frac1{s^2}e^{-st}\right]_0^5.
$$

Evaluate the endpoints:

$$
X(s)=\frac5s+\frac1{s^2}-\left(\frac{10}s+\frac1{s^2}\right)e^{-5s}
=\frac{5s+1-(10s+1)e^{-5s}}{s^2}.
$$

For a step-function check, write $x(t)=(5+t)[u_s(t)-u_s(t-5)]$. The shifted term uses $5+t=10+(t-5)$.`,
          hint: 'Upper limit truncates cleanly at $t=5$.',
          rationale: { whyThisMethod: 'Direct integration avoids shifting-algebra sign mistakes.', commonPitfall: tex`For a time shift, $(5+t)u_s(t-5)=[10+(t-5)]u_s(t-5)$; the shifted constant is $10$.` },
        },
        {
          id: 'ms23f2-s2',
          title: 'Part (b): Apply the Laplace transform and invert',
          content: tex`Apply the derivative rule with $x(0)=0$:
$$sX(s)-0+6X(s)=\frac5s,\qquad X(s)=\frac5{s(s+6)}.$$
Split the two simple poles:
$$X(s)=\frac56\left(\frac1s-\frac1{s+6}\right).$$
The inverse transform gives
$$x(t)=\frac56(1-e^{-6t}).$$
Check $x(0)=0$, $\dot{x}+6x=5$, and the long-time limit $x\to5/6$.`,
          hint: 'Check $x(0)=0$ and $x(\\infty)=5/6$.',
          rationale: { whyThisMethod: 'Standard first-order step response pair.', commonPitfall: tex`The solution must start at $0$ and tend to $5/6$ as $t\to\infty$.` },
        },
      ],
      finalAnswer: tex`(a) $X(s) = \frac{5s + 1 - (10s + 1)e^{-5s}}{s^2}$; (b) $x(t) = \frac{5}{6}(1 - e^{-6t})$.`,
      takeaway: 'Truncated piecewise signals integrate directly over their active support.',
    },
    'alpd-dinsis-uts1-24-q2': {
      title: 'MS2202 (2019 Curriculum) Midterm 1 2024 No. 2: Sinusoidally forced second-order ODE',
      source: 'MS2202 System Dynamics (2019 Curriculum) · Midterm 1 2024 No. 2',
      tags: ['MS2202', '2019 Curriculum', 'single ODE', 'undetermined coefficients'],
      known: 'Constant-coefficient ODE $\\ddot{x}+4\\dot{x}+4x=2\\sin(3t)$ to be solved without Laplace transform.',
      assumptions: ['The trial particular solution includes both sine and cosine because the first-derivative term couples them.'],
      statement: tex`**Source course:** MS2202 System Dynamics (**2019 Curriculum**): Midterm 1 (3 April 2024), No. 2 (10%).

Without using Laplace transform, determine the general solution $x(t)$ for $\ddot{x} + 4\dot{x} + 4x = 2\sin(3t)$.`,
      given: [
        tex`$\ddot{x}+4\dot{x}+4x=2\sin(3t)$`,
      ],
      asked: 'General solution $x(t) = x_h(t) + x_p(t)$.',
      sourceNotes: ['From equivalent 2019 Curriculum course MS2202 System Dynamics, Midterm 1 2024. Problems 1, 4, 5, 6 are outside the WF2102 syllabus and excluded.'],
      steps: [
        {
          id: 'ds24u1q2-s1',
          title: 'Homogeneous solution',
          content: tex`The homogeneous equation has characteristic polynomial
$$r^2+4r+4=(r+2)^2.$$
The repeated root $r=-2$ gives two independent functions, $e^{-2t}$ and $te^{-2t}$:
$$x_h(t)=(C_1+C_2t)e^{-2t}.$$
We keep both constants because the problem asks for a general solution.`,
          hint: 'Repeated root $r=-2$.',
          rationale: { whyThisMethod: 'Standard repeated-root homogeneous form.', commonPitfall: tex`The second independent solution includes the factor $t$.` },
        },
        {
          id: 'ds24u1q2-s2',
          title: 'Particular solution via undetermined coefficients',
          content: tex`Try both sine and cosine because differentiation converts one into the other:
$$x_p=A\cos3t+B\sin3t.$$
Then $\dot{x}_p=-3A\sin3t+3B\cos3t$ and $\ddot{x}_p=-9A\cos3t-9B\sin3t$.
Substitution gives
$$(-5A+12B)\cos3t+(-12A-5B)\sin3t=2\sin3t.$$
Match the coefficients:
$$-5A+12B=0,\qquad-12A-5B=2.$$
The first equation gives $A=12B/5$. Substitution into the second gives $-(169/5)B=2$, hence
$$B=-\frac{10}{169},\qquad A=-\frac{24}{169}.$$`,
          hint: 'Both $\\cos 3t$ and $\\sin 3t$ are required because of $4\\dot{x}$.',
          rationale: { whyThisMethod: 'First derivative mixes sine and cosine terms.', commonPitfall: tex`The derivative term mixes sine and cosine, so start with both in the trial solution.` },
        },
        {
          id: 'ds24u1q2-s3',
          title: 'Combine general solution',
          content: tex`Add the homogeneous and particular terms:
$$x(t)=(C_1+C_2t)e^{-2t}-\frac{24}{169}\cos3t-\frac{10}{169}\sin3t.$$
No initial conditions are given, so $C_1$ and $C_2$ remain arbitrary. Substitution confirms that the homogeneous terms give zero and the particular terms give $2\sin3t$.`,
          hint: 'Leave $C_1, C_2$ arbitrary since no ICs are given.',
          rationale: { whyThisMethod: 'Superposition principle for linear ODEs.' },
        },
      ],
      finalAnswer: tex`$x(t) = (C_1 + C_2 t)e^{-2t} - \frac{24}{169}\cos(3t) - \frac{10}{169}\sin(3t)$.`,
      takeaway: 'The first-derivative term couples sine and cosine, so the trial particular solution includes both. The denominator $169 = (-5)^2 + 12^2$ is the determinant of the linear system for the coefficients $A$ and $B$.',
    },
    'alpd-dinsis-uts1-24-q3': {
      title: 'MS2202 (2019 Curriculum) Midterm 1 2024 No. 3: Transfer function & Laplace step response',
      source: 'MS2202 System Dynamics (2019 Curriculum) · Midterm 1 2024 No. 3',
      tags: ['MS2202', '2019 Curriculum', 'Laplace transform', 'second-order ODE'],
      known: '$\\ddot{x}+4\\dot{x}+3x=f(t)$ with $x(0)=1, \\dot{x}(0)=0$ and unit-step input $f(t)=u_s(t)$.',
      assumptions: ['Transfer function uses zero ICs; part (b) includes $x(0)=1, \\dot{x}(0)=0$.'],
      statement: tex`**Source course:** MS2202 System Dynamics (**2019 Curriculum**): Midterm 1 (3 April 2024), No. 3 (15%).

Given $\ddot{x} + 4\dot{x} + 3x = f(t)$:

**a.** Find the transfer function $G(s) = X(s)/F(s)$.

**b.** Use Laplace transform to obtain $x(t)$ with $x(0)=1$, $\dot{x}(0)=0$, and unit-step $f(t)$.`,
      given: [
        tex`$\ddot{x}+4\dot{x}+3x=f(t)$`,
        tex`$x(0)=1,\quad\dot{x}(0)=0,\quad f(t)=u_s(t),\quad F(s)=1/s$`,
      ],
      asked: '$G(s)$ (a) and $x(t)$ via Laplace (b).',
      sourceNotes: ['From equivalent 2019 Curriculum course MS2202 System Dynamics, Midterm 1 2024.'],
      steps: [
        {
          id: 'ds24u1q3-s1',
          title: 'Part (a): Find the transfer function',
          content: tex`A transfer function describes the response with zero initial conditions. Under that condition, the Laplace transform gives
$$(s^2+4s+3)X(s)=F(s).$$
Therefore
$$G(s)=\frac{X(s)}{F(s)}=\frac1{s^2+4s+3}=\frac1{(s+1)(s+3)}.$$
We include the nonzero initial value only when finding the total response in part (b).`,
          hint: 'Always set ICs to zero for $G(s)$.',
          rationale: { whyThisMethod: 'Definition of LTI transfer function.', commonPitfall: tex`The initial value $x(0)=1$ belongs to part (b); set initial conditions to zero when finding $G(s)$.` },
        },
        {
          id: 'ds24u1q3-s2',
          title: 'Part (b): Laplace transform with ICs and inversion',
          content: tex`Insert $x(0)=1$, $\dot{x}(0)=0$, and $F(s)=1/s$:
$$(s^2X-s)+4(sX-1)+3X=\frac1s.$$
After collecting terms,

$$
X(s)=\frac{s^2+4s+1}{s(s+1)(s+3)}
=\frac As+\frac B{s+1}+\frac C{s+3}.
$$

Evaluate each numerator after canceling its corresponding pole:

$$
A=\frac{1}{(1)(3)}=\frac13,\qquad
B=\frac{1-4+1}{(-1)(2)}=1,\qquad
C=\frac{9-12+1}{(-3)(-2)}=-\frac13.
$$

Thus
$$x(t)=\frac13+e^{-t}-\frac13e^{-3t}.$$
The solution gives $x(0)=1$, $\dot{x}(0)=0$, and $\ddot{x}+4\dot{x}+3x=1$ for $t>0$.`,
          hint: 'Check $x(0)=1$ and $\\dot{x}(0)=0$.',
          rationale: { whyThisMethod: 'Cover-up method yields all three residues quickly.', commonPitfall: tex`Include the contribution $-4x(0)=-4$ from transforming $4\dot{x}$.` },
        },
      ],
      finalAnswer: tex`(a) $G(s) = \frac{1}{s^2+4s+3}$; (b) $x(t) = \frac{1}{3} + e^{-t} - \frac{1}{3}e^{-3t}$ ($t \ge 0$).`,
      takeaway: 'Transfer functions assume zero ICs, while full IVP responses combine initial-state and forced terms.',
    },
  },

  'alpd-m8': {
    'alpd-wf2102-uas25-q3': {
      title: 'Final 2025 No. 3: Matrix exponential and homogeneous solution',
      source: 'WF2102 Linear Algebra and Differential Equations · Final 2025 No. 3',
      tags: ['WF2102', 'ODE system', 'matrix exponential', 'diagonalization'],
      known: 'Coupled 2x2 ODE system with $e^{2t}(3 - 2e^{-2t}x_2)$ on the RHS and $\\vec{x}(0)=[-1,1]^T$.',
      assumptions: ['Hidden $-2x_2$ term on the RHS is moved into $A$ before diagonalizing.'],
      statement: tex`Consider the system of ODEs (25%):
$$\dot{x}_1 - 3x_1 - 4x_2 = e^{2t}(3 - 2e^{-2t}x_2),\qquad \dot{x}_2 - 2x_1 - 3x_2 = 2t,\qquad \vec{x}(0) = [-1\;\; 1]^T$$

**b.** Form $e^{At}$ using matrix diagonalization.

**c.** Compute the homogeneous solution of the system.`,
      given: [
        tex`$\dot{x}_1-3x_1-4x_2=e^{2t}(3-2e^{-2t}x_2)$`,
        tex`$\dot{x}_2-2x_1-3x_2=2t$`,
        tex`$\vec{x}(0)=[-1,1]^T$`,
      ],
      asked: '$e^{At}$ via diagonalization (b) and homogeneous solution $\\vec{x}_h(t)$ (c).',
      sourceNotes: ['From WF2102 Linear Algebra and Differential Equations (2024 to 2026 Curriculum). Sub-question labels on the printed paper start at b and c.'],
      steps: [
        {
          id: 'wf25f3-s1',
          title: 'Simplify the RHS and extract matrix A',
          content: tex`Expand the first right-hand side before collecting coefficients:
$$e^{2t}(3-2e^{-2t}x_2)=3e^{2t}-2x_2.$$
The term $-2x_2$ changes the coefficient of $x_2$:

$$
\dot{x}_1=3x_1+(4-2)x_2+3e^{2t},\qquad
\dot{x}_2=2x_1+3x_2+2t.
$$

We obtain $\dot{\vec{x}}=A\vec{x}+\vec{g}(t)$ with

$$
A=\begin{bmatrix}3&2\\2&3\end{bmatrix},\qquad
\vec{g}(t)=\begin{bmatrix}3e^{2t}\\2t\end{bmatrix}.
$$

`,
          hint: 'Distribute $e^{2t}$ to see $e^{2t}e^{-2t}=1$.',
          rationale: { whyThisMethod: 'Reveals the true symmetric coefficient matrix $A$.', commonPitfall: tex`Expand $e^{2t}(3-2e^{-2t}x_2)$ before reading off $a_{12}$. The correct entry is $2$.` },
        },
        {
          id: 'wf25f3-s2',
          title: 'Diagonalize A and form the matrix exponential (Answer b)',
          content: tex`The characteristic equation is
$$\det(A-\lambda I)=(3-\lambda)^2-4=(\lambda-1)(\lambda-5)=0.$$
For $\lambda_1=1$, the eigenvector equation gives $v_1+v_2=0$; choose $[-1,1]^T$. For $\lambda_2=5$, it gives $v_1=v_2$; choose $[1,1]^T$.

$$
P=\begin{bmatrix}-1&1\\1&1\end{bmatrix},\quad D=\begin{bmatrix}1&0\\0&5\end{bmatrix},\quad
P^{-1}=\frac12\begin{bmatrix}-1&1\\1&1\end{bmatrix}.
$$

Multiply $Pe^{Dt}P^{-1}$:

$$
e^{At}=\frac12\begin{bmatrix}-e^t&e^{5t}\\e^t&e^{5t}\end{bmatrix}
\begin{bmatrix}-1&1\\1&1\end{bmatrix}
=\frac12\begin{bmatrix}e^{5t}+e^t&e^{5t}-e^t\\e^{5t}-e^t&e^{5t}+e^t\end{bmatrix}.
$$

At $t=0$, the result is $I$; its derivative at $t=0$ is $A$.`,
          hint: 'Check $e^{A\\cdot 0} = I$.',
          rationale: { whyThisMethod: 'Diagonalization turns $e^{At}$ into a $2\\times 2$ product.', commonPitfall: tex`Keep the eigenvalue order in $D$ aligned with the eigenvector columns in $P$.` },
        },
        {
          id: 'wf25f3-s3',
          title: 'Compute the homogeneous solution (Answer c)',
          content: tex`The general homogeneous solution is
$$\vec{x}_h=c_1\begin{bmatrix}-1\\1\end{bmatrix}e^t+c_2\begin{bmatrix}1\\1\end{bmatrix}e^{5t}.$$
For the zero-input response with the stated initial vector, multiply by $e^{At}$:

$$
\vec{x}_h(t)=e^{At}\begin{bmatrix}-1\\1\end{bmatrix}
=\frac12\begin{bmatrix}-(e^{5t}+e^t)+(e^{5t}-e^t)\\-(e^{5t}-e^t)+(e^{5t}+e^t)\end{bmatrix}
=\begin{bmatrix}-e^t\\e^t\end{bmatrix}.
$$

The initial vector lies entirely along the $\lambda=1$ eigenvector, so the $e^{5t}$ term vanishes in this homogeneous response. The nonzero forcing would add a particular response; part (c) asks only for the homogeneous one.`,
          hint: 'Notice $\\vec{x}(0)$ aligns directly with the $\\lambda_1=1$ eigenvector.',
          rationale: { whyThisMethod: 'Direct multiplication by $e^{At}$ enforces $\\vec{x}_h(0)=\\vec{x}(0)$.', commonPitfall: tex`Write the general homogeneous solution first. The forced system also has a particular response.` },
        },
      ],
      finalAnswer: tex`(b) $e^{At} = \frac{1}{2}\begin{bmatrix}e^{5t}+e^t & e^{5t}-e^t\\ e^{5t}-e^t & e^{5t}+e^t\end{bmatrix}$; (c) $\vec{x}_h(t) = [-e^t,\; e^t]^T$ for $\vec{x}(0)=[-1,1]^T$.`,
      takeaway: 'Always expand and simplify RHS forcing terms before reading off matrix $A$.',
    },
    'alpd-wf2102-uas25-q4': {
      title: 'Final 2025 No. 4: First-order conversion, fundamental matrix, and total solution',
      source: 'WF2102 Linear Algebra and Differential Equations · Final 2025 No. 4',
      tags: ['WF2102', 'ODE system', 'fundamental matrix', 'variation of parameters'],
      known: 'Nonhomogeneous second-order IVP $y\'\' + 2y\' - 15y = 2t$, $y(0)=0, y\'(0)=1$.',
      assumptions: ['Standard state variables $x_1 = y$ and $x_2 = y\'$.'],
      statement: tex`Consider $\dfrac{d^2y}{dt^2} + 2\dfrac{dy}{dt} - 15y = 2t$, $y(0)=0, y'(0)=1$ (25%):

**a.** Convert into a first-order system of ODEs.

**b.** Compute the fundamental matrix from 4a.

**c.** Compute the total solution of the system.`,
      given: [
        tex`$y''+2y'-15y=2t$`,
        tex`$y(0)=0,\quad y'(0)=1$`,
      ],
      asked: 'First-order system (a), fundamental matrix $\\Phi(t)$ (b), and total solution $[y(t), y\'(t)]^T$ (c).',
      sourceNotes: ['From WF2102 Linear Algebra and Differential Equations (2024 to 2026 Curriculum).'],
      steps: [
        {
          id: 'wf25f4-s1',
          title: 'Convert to first-order system (Answer a)',
          content: tex`Choose $x_1=y$ and $x_2=y'$. Then $\dot{x}_1=x_2$, while the original equation gives $\dot{x}_2=15x_1-2x_2+2t$:

$$
\dot{\vec{x}}=\begin{bmatrix}0&1\\15&-2\end{bmatrix}\vec{x}
+\begin{bmatrix}0\\2t\end{bmatrix},\qquad
\vec{x}(0)=\begin{bmatrix}0\\1\end{bmatrix}.
$$

The first state tracks $y$ and the second tracks its derivative.`,
          hint: 'Flip signs when moving $2y\' - 15y$ to the RHS.',
          rationale: { whyThisMethod: 'Standard companion-matrix conversion.', commonPitfall: tex`Moving $2y'-15y$ to the right changes both signs.` },
        },
        {
          id: 'wf25f4-s2',
          title: 'Form the fundamental matrix (Answer b)',
          content: tex`The characteristic equation is
$$\det(A-\lambda I)=\lambda^2+2\lambda-15=(\lambda+5)(\lambda-3)=0.$$
The first eigenvector row gives $v_2=\lambda v_1$. We can therefore choose $[-1,5]^T$ for $\lambda=-5$ and $[1,3]^T$ for $\lambda=3$.

Place the corresponding vector solutions in columns:
$$\Phi(t)=\begin{bmatrix}-e^{-5t}&e^{3t}\\5e^{-5t}&3e^{3t}\end{bmatrix}.$$
Its determinant is $-8e^{-2t}\ne0$, so the columns are independent. Since $\Phi(0)\ne I$, normalize it:

$$
e^{At}=\Phi(t)\Phi^{-1}(0)=\frac18
\begin{bmatrix}5e^{3t}+3e^{-5t}&e^{3t}-e^{-5t}\\15e^{3t}-15e^{-5t}&3e^{3t}+5e^{-5t}\end{bmatrix}.
$$

`,
          hint: 'Verify $\\det(\\Phi(0)) = -8 \\neq 0$.',
          rationale: { whyThisMethod: 'Columns are linearly independent homogeneous solutions.', commonPitfall: tex`For a fundamental matrix with $\Phi(0)\ne I$, include $\Phi^{-1}(0)$ in the initial-state term.` },
        },
        {
          id: 'wf25f4-s3',
          title: 'Total solution via matrix variation of parameters (Answer c)',
          content: tex`First compute the inverse matrix:
$$\Phi^{-1}(t)=\frac18\begin{bmatrix}-3e^{5t}&e^{5t}\\5e^{-3t}&e^{-3t}\end{bmatrix}.$$
Multiplication by $\vec{g}(t)=[0,2t]^T$ leaves two scalar integrals:

$$
\vec{u}(t)=\int_0^t\Phi^{-1}(\tau)\vec{g}(\tau)\,d\tau
=\frac14\begin{bmatrix}\int_0^t\tau e^{5\tau}\,d\tau\\\int_0^t\tau e^{-3\tau}\,d\tau\end{bmatrix}.
$$

Integration by parts gives

$$
\vec{u}(t)=\frac14\begin{bmatrix}
\frac{5t-1}{25}e^{5t}+\frac1{25}\\
-\frac{3t+1}{9}e^{-3t}+\frac19
\end{bmatrix}.
$$

Now add the initial-state response: $\vec{x}=e^{At}\vec{x}(0)+\Phi(t)\vec{u}(t)$.
$$y(t)=-\frac2{15}t-\frac4{225}+\frac{11}{72}e^{3t}-\frac{27}{200}e^{-5t},$$
$$y'(t)=-\frac2{15}+\frac{11}{24}e^{3t}+\frac{27}{40}e^{-5t}.$$
At $t=0$, $y=(-32+275-243)/1800=0$ and $y'=(-16+55+81)/120=1$. Differentiation confirms the second state equals $y'$, and substitution gives $y''+2y'-15y=2t$.`,
          hint: 'Verify $y(0)=0$ and $y\'(0)=1$.',
          rationale: { whyThisMethod: 'Definite integration from $0$ to $t$ keeps initial conditions exact.', commonPitfall: tex`Use a common denominator when checking the initial values, then substitute into both system equations.` },
        },
      ],
      finalAnswer: tex`(a) $\dot{\vec{x}}=\begin{bmatrix}0&1\\ 15&-2\end{bmatrix}\vec{x}+\begin{bmatrix}0\\ 2t\end{bmatrix}$; (b) $\Phi(t)=\begin{bmatrix}-e^{-5t}&e^{3t}\\ 5e^{-5t}&3e^{3t}\end{bmatrix}$; (c) $y(t)=-\frac{2}{15}t-\frac{4}{225}+\frac{11}{72}e^{3t}-\frac{27}{200}e^{-5t}$ and $y'(t)=-\frac2{15}+\frac{11}{24}e^{3t}+\frac{27}{40}e^{-5t}$.`,
      takeaway: 'Check $x_2=\\dot{x}_1$, both system equations, and the initial values. All three checks matter.',
    },
    'alpd-dinsis-uts2-24-q5': {
      title: 'MS2202 (2019 Curriculum) Midterm 2 2024 No. 5: State-space (first-order system) conversion',
      source: 'MS2202 System Dynamics (2019 Curriculum) · Midterm 2 2024 No. 5',
      tags: ['MS2202', '2019 Curriculum', 'ODE system', 'state space', 'transfer function'],
      known: 'Second-order ODE with input derivative: $2\\ddot{x} + 3\\dot{x} + 25x = 3\\dot{f}(t)$.',
      assumptions: ['Uses controllable canonical form to eliminate $\\dot{f}(t)$ from the state equation.'],
      statement: tex`**Source course:** MS2202 System Dynamics (**2019 Curriculum**): Midterm 2 (22 April 2024), No. 5 (15%).

Given $2\ddot{x} + 3\dot{x} + 25x = 3\dot{f}(t)$:

**a.** Find the transfer function $G(s)$.

**b.** Find the state-space representation ($A, B, C, D$).`,
      given: [
        tex`$2\ddot{x}+3\dot{x}+25x=3\dot{f}(t)$`,
      ],
      asked: '$G(s)$ (a) and matrices $A, B, C, D$ (b).',
      sourceNotes: ['From equivalent 2019 Curriculum course MS2202 System Dynamics, Midterm 2 2024. Problems 1 to 4 are outside the WF2102 syllabus and excluded.'],
      steps: [
        {
          id: 'ds24u2q5-s1',
          title: 'Part (a): Find the transfer function',
          content: tex`For the zero-initial-condition transfer function,
$$(2s^2+3s+25)X(s)=3sF(s).$$
Divide both sides by the coefficient polynomial:

$$
G(s)=\frac{X(s)}{F(s)}=\frac{3s}{2s^2+3s+25}
=\frac{(3/2)s}{s^2+(3/2)s+25/2}.
$$

Dividing all coefficients by $2$ makes the leading denominator coefficient equal to $1$.`,
          hint: 'Normalize the denominator to monic form.',
          rationale: { whyThisMethod: 'Prepares coefficients directly for canonical state-space form.', commonPitfall: tex`Divide the numerator and every denominator coefficient by $2$ when making the denominator monic.` },
        },
        {
          id: 'ds24u2q5-s2',
          title: 'Part (b): State-space matrices A, B, C, D',
          content: tex`Introduce $z(t)$ satisfying
$$\ddot{z}+\frac32\dot{z}+\frac{25}2z=f(t),\qquad x(t)=\frac32\dot{z}(t).$$
The auxiliary variable lets us write the state equation using $f$, without $\dot{f}$. Choose $x_1=z$ and $x_2=\dot{z}$:
$$\dot{x}_1=x_2,\qquad \dot{x}_2=-\frac{25}2x_1-\frac32x_2+f,\qquad x=\frac32x_2.$$
Thus

$$
A=\begin{bmatrix}0&1\\-25/2&-3/2\end{bmatrix},\quad
B=\begin{bmatrix}0\\1\end{bmatrix},\quad
C=\begin{bmatrix}0&3/2\end{bmatrix},\quad D=[0].
$$

The output $x$ differs from the two-state vector $\vec{x}$. Check the input-output relation:
$$C(sI-A)^{-1}B=\frac{(3/2)s}{s^2+(3/2)s+25/2}=G(s).$$`,
          hint: 'Check $C(sI-A)^{-1}B = G(s)$.',
          rationale: { whyThisMethod: 'Controllable canonical form avoids $\\dot{f}(t)$ in the state equations.', commonPitfall: tex`Choosing $x_1=x$ and $x_2=\dot{x}$ leaves $\dot{f}$ in the state equation; the auxiliary state avoids that term.` },
        },
      ],
      finalAnswer: tex`(a) $G(s)=\frac{3s}{2s^2+3s+25}$; (b) $A=\begin{bmatrix}0&1\\ -12.5&-1.5\end{bmatrix}$, $B=\begin{bmatrix}0\\ 1\end{bmatrix}$, $C=\begin{bmatrix}0&1.5\end{bmatrix}$, $D=[0]$.`,
      takeaway: 'Use an auxiliary state variable whenever input derivatives appear on the RHS.',
    },
    'alpd-dinsis-uas-24-q2': {
      title: 'MS2202 (2019 Curriculum) Final 2024 No. 2: Transfer function, state space, & Laplace response',
      source: 'MS2202 System Dynamics (2019 Curriculum) · Final 2024 No. 2',
      tags: ['MS2202', '2019 Curriculum', 'ODE system', 'state space', 'Laplace transform'],
      known: '$\\ddot{x}+5\\dot{x}+6x = \\dot{y}+y$ with $x(0)=0, \\dot{x}(0)=1, y(0)=0$, and unit-step $y(t)$.',
      assumptions: [
        tex`The paper does not distinguish $0^-$ from $0^+$. Here we read its initial conditions as pre-step values: $x(0^-)=0$, $\dot{x}(0^-)=1$, and $y(0^-)=0$.`,
        tex`The input rises from $0$ to $1$, so $\dot{y}(t)=\delta(t)$ and $\dot{x}(0^+)=2$. If the stated derivative is a post-step value, use the alternative shown at the end of part (c).`,
      ],
      statement: tex`**Source course:** MS2202 System Dynamics (**2019 Curriculum**): Final (10 June 2024), No. 2 (20%).

Given $\ddot{x} + 5\dot{x} + 6x = \dot{y} + y$:

**a.** Find the transfer function.

**b.** Find the state-space matrices $A, B, C, D$.

**c.** With $x(0)=0, \dot{x}(0)=1, y(0)=0$, use Laplace transform to find $x(t)$ for unit-step $y(t)$.`,
      given: [
        tex`$\ddot{x}+5\dot{x}+6x=\dot{y}+y$`,
        tex`As written in the paper: $x(0)=0,\quad\dot{x}(0)=1,\quad y(0)=0,\quad y(t)=u_s(t)$`,
      ],
      asked: '$G(s)$ (a), state-space $A,B,C,D$ (b), and $x(t)$ via Laplace (c).',
      sourceNotes: ['From equivalent 2019 Curriculum course MS2202 System Dynamics, Final 2024. Problems 1, 3, 4, 5 are outside the WF2102 syllabus and excluded.'],
      steps: [
        {
          id: 'ds24f2-s1',
          title: 'Parts (a) & (b): Transfer function and state-space matrices',
          content: tex`With zero initial conditions,
$$(s^2+5s+6)X=(s+1)Y,\qquad G(s)=\frac{s+1}{(s+2)(s+3)}.$$
To form a first-order system, choose an auxiliary variable satisfying
$$\ddot{z}+5\dot{z}+6z=y,\qquad x=z+\dot{z}.$$
Set $x_1=z$ and $x_2=\dot{z}$. Then $\dot{x}_1=x_2$, $\dot{x}_2=-6x_1-5x_2+y$, and the output is $x=x_1+x_2$:

$$
A=\begin{bmatrix}0&1\\-6&-5\end{bmatrix},\quad
B=\begin{bmatrix}0\\1\end{bmatrix},\quad C=\begin{bmatrix}1&1\end{bmatrix},\quad D=[0].
$$

Multiplying $C(sI-A)^{-1}B$ reproduces the transfer function.`,
          hint: 'Read $C$ from numerator $1 + 1\\cdot s$.',
          rationale: { whyThisMethod: 'Direct canonical mapping from monic transfer function.', commonPitfall: tex`In this realization, the entries of $C$ follow ascending powers of $s$, starting with the constant.` },
        },
        {
          id: 'ds24f2-s2',
          title: 'Part (c): Laplace transform with ICs and inversion',
          content: tex`Use the pre-step convention $x(0^-)=0$, $\dot{x}(0^-)=1$, and $y(0^-)=0$. The unit step has $Y(s)=1/s$:
$$(s^2X-1)+5sX+6X=(sY-0)+Y.$$
Therefore
$$X(s)=\frac{2s+1}{s(s+2)(s+3)}.$$
Partial fractions give

$$
A=\frac1{(2)(3)}=\frac16,\quad
B=\frac{-4+1}{(-2)(1)}=\frac32,\quad
C=\frac{-6+1}{(-3)(-1)}=-\frac53.
$$

Inverting yields
$$x(t)=\frac16+\frac32e^{-2t}-\frac53e^{-3t}.$$
The input derivative is an impulse. Integrating across $t=0$ gives $\dot{x}(0^+)-\dot{x}(0^-)=1$, so the solution has $\dot{x}(0^+)=2$. It also satisfies $x(0^+)=0$ and $\ddot{x}+5\dot{x}+6x=1$ for $t>0$.

If the paper instead intends the **post-step** condition $\dot{x}(0^+)=1$, solve the $t>0$ equation with that value:
$$x(t)=\frac16+\frac12e^{-2t}-\frac23e^{-3t}.$$
The two answers use different initial conditions. State which side of the input change you mean before applying the derivative rule.`,
          hint: 'Note $\\dot{x}(0^+)=2$ jumps by $+1$ from $\\dot{x}(0^-)=1$ due to $\\dot{y}=\\delta(t)$.',
          rationale: { whyThisMethod: 'Laplace handles the impulse derivative of the unit step automatically.', commonPitfall: tex`Distinguish $\dot{x}(0^-)$ from $\dot{x}(0^+)$. The impulse changes the derivative by $+1$.` },
        },
      ],
      finalAnswer: tex`(a) $G(s)=\frac{s+1}{s^2+5s+6}$; (b) $A=\begin{bmatrix}0&1\\ -6&-5\end{bmatrix}, B=\begin{bmatrix}0\\ 1\end{bmatrix}, C=\begin{bmatrix}1&1\end{bmatrix}, D=[0]$; (c) For $\dot{x}(0^-)=1$, $x(t)=\frac16+\frac32e^{-2t}-\frac53e^{-3t}$, with $\dot{x}(0^+)=2$. If the intended condition is $\dot{x}(0^+)=1$, use $x(t)=\frac16+\frac12e^{-2t}-\frac23e^{-3t}$.`,
      takeaway: 'A step-input derivative produces an impulse. Distinguish pre-step and post-step values to avoid counting its effect twice.',
    },
  },
};
