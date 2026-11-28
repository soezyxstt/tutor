import type { ProblemItem, SolutionStep, StepCheckpoint } from '@tutor/core';

export const tex = String.raw;

export const sourceFile = (id: string, file: string, pages: number[], original: string): NonNullable<ProblemItem['sourceDetails']> => ({
  url: `https://drive.google.com/file/d/${id}/view`, file, pages, original, originalLanguage: 'en',
});

export const reference = (id: string, title: string, pages: number[]) => ({ url: `https://drive.google.com/file/d/${id}/view`, title, pages });

export function step(id: string, title: string, content: string, why: string, pitfall?: string, checkpoint?: StepCheckpoint): SolutionStep {
  return { id, title, content, hint: why, rationale: { whyThisMethod: why, commonPitfall: pitfall }, checkpoint };
}

export function decision(prompt: string, yes: string, no: string, feedback: string): StepCheckpoint {
  return { prompt, correctOptionId: 'a', options: [
    { id: 'a', label: yes, feedback: 'Tepat. ' + feedback },
    { id: 'b', label: no, feedback, misconceptionTag: 'model-assumption' },
  ] };
}

export const refs = {
  free: reference('12aIDHkwa0stnL1DKju9xZoJHmwZGR8RG', 'Getaran bebas satu derajat kebebasan', [10, 11, 12, 13, 14, 15, 16, 17]),
  energy: reference('1L8yBv3L7Ca5GPIIIhzT__BxlH7ndnXBb', 'Metode energi', [2, 3, 4, 5, 6, 7]),
  equivalent: reference('1lEqh-Lhc9yuLiAywEngW67aAwJ4hg8xW', 'Sistem ekuivalen', [2, 3, 4, 5]),
  viscous: reference('18_PrRHUoJm04oBGxYVvw0wBYMlD0pMiS', 'Getaran bebas dengan redaman viskos', [2, 3, 4, 5, 6, 7, 8, 9, 10]),
  decrement: reference('1ojNmQ6-xNWr7m8RE7lvDWELI9k3WVcW4', 'Redaman dan penurunan logaritmik', [3, 4, 5, 6]),
  harmonic: reference('1pcxQsWzLbRk8D5G5KYeZ90D9Fj-K2Xwm', 'Getaran paksa harmonik', [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]),
  rotor: reference('1znzYKBMfVkmftJfrWc7kNVYDeRFaXh1o', 'Getaran akibat ketakseimbangan putar', [2, 3, 4, 5, 6]),
  modes: reference('101JZj4sRgKEgocWW6jS8pTCoYfh9Ide9', 'Getaran dua derajat kebebasan', [3, 4, 5, 6, 7, 8, 9]),
};
