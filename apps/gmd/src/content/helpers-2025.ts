import type { ProblemItem, SolutionStep, StepCheckpoint } from '@tutor/core';

export const R = String.raw;
export const examSources2025 = {
  uts1: { url: 'https://drive.google.com/file/d/1HMM_6jZIj5z5AQT-bdit3t0A6nsOWUS5/view?usp=drivesdk', file: 'UTS 1 MS3104 Sem 1 20252026.pdf' },
  uts2: { url: 'https://drive.google.com/file/d/1L0DVKEs55BybuHpuhSQV3MboJDxafBw5/view?usp=drivesdk', file: 'UTS 2 MS3104 Sem 1 20252026.pdf' },
  uas: { url: 'https://drive.google.com/file/d/1dtj5WVK00DInxGPj7VKvsSrcc1RPVqkK/view?usp=drivesdk', file: 'UAS MS3104 Sem 1 20252026.pdf' },
};
const referenceIds: Record<string, [string, string]> = {
  basics: ['12aIDHkwa0stnL1DKju9xZoJHmwZGR8RG', 'Modul 2: Getaran bebas satu derajat kebebasan'],
  energy: ['1L8yBv3L7Ca5GPIIIhzT__BxlH7ndnXBb', 'Modul 3: Cara energi'],
  equivalent: ['1lEqh-Lhc9yuLiAywEngW67aAwJ4hg8xW', 'Modul 4: Pegas dan massa ekuivalen'],
  viscous: ['18_PrRHUoJm04oBGxYVvw0wBYMlD0pMiS', 'Modul 5: Redaman viskos'],
  decrement: ['1ojNmQ6-xNWr7m8RE7lvDWELI9k3WVcW4', 'Modul 6-1: Logarithmic decrement'],
  harmonic: ['1pcxQsWzLbRk8D5G5KYeZ90D9Fj-K2Xwm', 'Modul 7: Eksitasi gaya harmonik'],
  unbalance: ['1znzYKBMfVkmftJfrWc7kNVYDeRFaXh1o', 'Modul 8: Massa tak seimbang pada rotor'],
  isolation: ['18zS_l8SLGjvrNF4Zfa4ymut3uTiJ9i3l', 'Modul 9: Isolasi getaran'],
  modes: ['101JZj4sRgKEgocWW6jS8pTCoYfh9Ide9', 'Modul 11: Dua derajat kebebasan'],
};
export function reference(key: string, pages: number[]) {
  const [id, title] = referenceIds[key];
  return { url: `https://drive.google.com/file/d/${id}/view`, title, pages };
}
export function evidence(exam: keyof typeof examSources2025, pages: number[], original: string, references: ReturnType<typeof reference>[] = []): NonNullable<ProblemItem['sourceDetails']> {
  return { ...examSources2025[exam], pages, original, originalLanguage: 'en', references };
}
export function step(id: string, title: string, content: string, extra: Omit<Partial<SolutionStep>, 'id' | 'title' | 'content'> = {}): SolutionStep {
  return { id, title, content, ...extra };
}
export function check(id: string, prompt: string, correct: [string, string], incorrect: Array<[string, string, string]>): StepCheckpoint {
  return {
    prompt,
    options: [{ id: `${id}-a`, label: correct[0], feedback: correct[1] }, ...incorrect.map((x, i) => ({ id: `${id}-${i + 1}`, label: x[0], feedback: x[1], misconceptionTag: x[2] }))],
    correctOptionId: `${id}-a`,
  };
}
