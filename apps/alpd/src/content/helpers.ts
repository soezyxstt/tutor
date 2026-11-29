import type {
  ExamHook,
  FormulaSource,
  MaterialDerivation,
  MaterialItem,
  MicroTheoryUnit,
  PracticeQuestion,
  ProblemItem,
  SolutionStep,
  StepCheckpoint,
} from '@tutor/core';

export const tex = String.raw;

export const driveFileUrl = (id: string) => `https://drive.google.com/file/d/${id}/view`;
export const driveFolderUrl = (id: string) => `https://drive.google.com/drive/folders/${id}`;

export const sourceFile = (
  id: string,
  file: string,
  pages: number[],
  original: string,
  originalLanguage: 'id' | 'en' = 'id',
  references?: Array<{ url: string; title: string; pages: number[] }>,
): NonNullable<ProblemItem['sourceDetails']> => ({
  url: driveFileUrl(id),
  file,
  pages,
  original,
  originalLanguage,
  originalStatus: 'verified',
  originalFormat: 'markdown',
  ...(references ? { references } : {}),
});

export const refDoc = (id: string, title: string, pages: number[]) => ({
  url: driveFileUrl(id),
  title,
  pages,
});

export function step(
  id: string,
  title: string,
  content: string,
  why: string,
  pitfall?: string,
  checkpoint?: StepCheckpoint,
  formulaSources?: FormulaSource[],
): SolutionStep {
  return {
    id,
    title,
    content,
    hint: why,
    rationale: { whyThisMethod: why, commonPitfall: pitfall },
    ...(checkpoint ? { checkpoint } : {}),
    ...(formulaSources ? { formulaSources } : {}),
  };
}

export function decision(
  prompt: string,
  correctLabel: string,
  wrongLabel: string,
  feedback: string,
  misconceptionTag = 'model-selection',
): StepCheckpoint {
  return {
    prompt,
    correctOptionId: 'a',
    options: [
      { id: 'a', label: correctLabel, feedback: `Tepat. ${feedback}` },
      { id: 'b', label: wrongLabel, feedback, misconceptionTag },
    ],
  };
}

export function mcq(
  id: string,
  prompt: string,
  options: Array<{ id: string; label: string; feedback: string; misconceptionTag?: string }>,
  correctOptionId: string,
  explanation: string,
  hint?: string,
): PracticeQuestion {
  return { id, prompt, options, correctOptionId, explanation, ...(hint ? { hint } : {}) };
}

export function microUnit(
  id: string,
  title: string,
  intuition: string,
  formal: string,
  validityBounds: string,
  decisionCheck: PracticeQuestion,
): MicroTheoryUnit {
  return { id, title, intuition, formal, validityBounds, decisionCheck };
}

export function material(config: {
  id: string;
  slug: string;
  title: string;
  estimatedMinutes: number;
  tags: string[];
  examHook: ExamHook;
  keyFormula: { label: string; latex: string; note: string };
  body: string;
  microUnits: MicroTheoryUnit[];
  derivations: MaterialDerivation[];
  checkpoints: string[];
}): MaterialItem {
  return { kind: 'material', ...config };
}

export const refs = {
  ms2102Bab3: (pages: number[]) =>
    refDoc('1t5g_1PViU8FrE-HwGZ5zD_-oVPfWXQDt', 'MS2102 Analisis Teknik Dasar (Kurikulum 2019): Bab 3 Aljabar Linier dan Matriks', pages),
  ms2102Bab6: (pages: number[]) =>
    refDoc('1g2Xd_slCb-9HBxwhG02rJ4szuNr0MKxt', 'MS2102 Analisis Teknik Dasar (Kurikulum 2019): Bab 6 Persamaan Diferensial Biasa', pages),
  ms2102Bab7: (pages: number[]) =>
    refDoc('1Obo6PC8_kA8en6fbjZZ_G8zHwbNdXmqz', 'MS2102 Analisis Teknik Dasar (Kurikulum 2019): Bab 7 Transformasi Laplace', pages),
  anumMatrix: (pages: number[]) =>
    refDoc('1ett5MlMqUNJr_6JzUfO19QpF03r0Q0xl', 'MS2201 Analisis Numerik (Kurikulum 2019): Algebraic Equation and Matrix', pages),
  wf2102Uas2025: (pages: number[]) =>
    refDoc('1rSqIOSYuWSoVXQizGWJ8-BgErNgzugx-', 'WF2102 Aljabar Linear dan Persamaan Diferensial: UAS 2025 (termasuk Tabel Laplace)', pages),
  wf2102Uts2024: (pages: number[]) =>
    refDoc('1eN2C0S59aMbpu0gds41-Bp4NhH04s-ur', 'WF2102 Aljabar Linear dan Persamaan Diferensial: UTS 2024 (foto naskah WF2101)', pages),
};
