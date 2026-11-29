import type { FormulaSource, LessonTranslation, ProblemItem } from '@tutor/core';

const file = 'UP2_Perpan_Essay_2024.pdf';
const url = 'https://drive.google.com/file/d/1nO0AJk0A_97xeoXEI4ZjU9Ee8H8en3CA/view';

// Transcribed from the unnumbered equation sheet (PDF pages 1–2), not the
// worked calculations. Keep the paper's own symbol choices and restrictions.
const verified: Readonly<Record<string, readonly (readonly [number, string])[]>> = {
  'ht-2024-e2-q1-s1': [
    [2, String.raw`\overline{Nu}_D = 2+\left(0.4Re_D^{1/2}+0.06Re_D^{2/3}\right)Pr^{0.4}\left(\frac{\mu_f}{\mu_{f,s}}\right)^{1/4}`],
  ],
  'ht-2024-e2-q1-s2': [
    [1, String.raw`\frac{T_{s,1}-T_{s,2}}{T_{s,2}-T_\infty}=\frac{L/kA}{1/hA}=\frac{hL}{k}=Bi`],
  ],
  'ht-2024-e2-q1-s3': [
    [1, String.raw`\frac{\theta}{\theta_i}=\exp\left[-\left(\frac{hA_s}{\rho Vc}\right)t\right]`],
  ],
  'ht-2024-e2-q2-s2': [
    [1, String.raw`\left(\frac{x_{fd,t}}{D}\right)_{\mathrm{lam}}\approx 0.05\,Re_D\,Pr`],
  ],
  'ht-2024-e2-q2-s3': [
    [2, String.raw`Gz_D\equiv(D/x)\,Re_D\,Pr`],
    [2, String.raw`\overline{Nu}_D = 3.66+\frac{0.0668\,Gz_D}{1+0.04\,Gz_D^{2/3}}\quad\begin{bmatrix}T_s=\text{constant}\\\text{thermal entry length}\\\text{or}\\\text{combined entry length with }Pr\gtrsim 5\end{bmatrix}`],
  ],
  'ht-2024-e2-q2-s4': [
    [2, String.raw`\frac{\Delta T_o}{\Delta T_i}=\frac{T_s-T_{m,o}}{T_s-T_{m,i}}=\exp\left(-\frac{PL}{\dot m c_p}\overline h\right)\qquad T_s=\text{constant}`],
  ],
};

function sources(stepId: string): FormulaSource[] {
  return (verified[stepId] ?? []).map(([page, sourceFormula]) => ({ label: file, url, pages: [page], sourceFormula }));
}

export function addExamFormulaSources(problems: ProblemItem[]): ProblemItem[] {
  return problems.map((problem) => {
    if (!problem.steps.some((step) => verified[step.id])) return problem;
    return { ...problem, steps: problem.steps.map((step) => verified[step.id]
      ? { ...step, formulaSources: [...(step.formulaSources ?? []), ...sources(step.id)] }
      : step) };
  });
}

export function addExamFormulaTranslations(translations: Record<string, LessonTranslation>): Record<string, LessonTranslation> {
  return Object.fromEntries(Object.entries(translations).map(([id, translation]) => {
    if (!('steps' in translation) || !translation.steps?.some((step) => verified[step.id])) return [id, translation];
    return [id, { ...translation, steps: translation.steps.map((step) => verified[step.id]
      ? { ...step, formulaSources: [...(step.formulaSources ?? []), ...sources(step.id)] }
      : step) }];
  }));
}
