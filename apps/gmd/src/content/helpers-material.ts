import type { PracticeQuestion, MicroTheoryUnit } from '@tutor/core';

export type OptionTuple = [label: string, feedback: string, misconceptionTag?: string];

export function question(id: string, prompt: string, options: OptionTuple[], correct: number, explanation: string, hint?: string): PracticeQuestion {
  return {
    id, prompt, correctOptionId: `${id}-o${correct + 1}`, explanation, hint,
    options: options.map(([label, feedback, misconceptionTag], index) => ({
      id: `${id}-o${index + 1}`, label, feedback,
      ...(misconceptionTag ? { misconceptionTag } : index !== correct ? { misconceptionTag: `${id}-misconception-${index + 1}` } : {}),
    })),
  };
}

export function theory(id: string, title: string, intuition: string, formal: string, validityBounds: string, decisionCheck: PracticeQuestion): MicroTheoryUnit {
  return { id, title, intuition, formal, validityBounds, decisionCheck };
}

export const materialSources = {
  basics: { id: '11tqcS6DJzEqbM5USc2cFSHzbe5YLBR_w', title: 'Modul 1: Pengantar Kuliah GMD' },
  free: { id: '12aIDHkwa0stnL1DKju9xZoJHmwZGR8RG', title: 'Modul 2: Getaran 1-DOF Tanpa Peredam' },
  energy: { id: '1L8yBv3L7Ca5GPIIIhzT__BxlH7ndnXBb', title: 'Modul 3: Cara Energi' },
  equivalent: { id: '1lEqh-Lhc9yuLiAywEngW67aAwJ4hg8xW', title: 'Modul 4: Konstanta Pegas dan Massa Ekivalen' },
  viscous: { id: '18_PrRHUoJm04oBGxYVvw0wBYMlD0pMiS', title: 'Modul 5: Peredam Viskos' },
  decrement: { id: '1ojNmQ6-xNWr7m8RE7lvDWELI9k3WVcW4', title: 'Modul 6-1: Logarithmic Decrement' },
  coulomb: { id: '1A8EZhJS7Si8gUhHk0hFebhCg1RKM236_', title: 'Modul 6-2: Peredam Gesekan' },
  harmonic: { id: '1pcxQsWzLbRk8D5G5KYeZ90D9Fj-K2Xwm', title: 'Modul 7: Eksitasi Gaya Harmonik' },
  unbalance: { id: '1znzYKBMfVkmftJfrWc7kNVYDeRFaXh1o', title: 'Modul 8: Massa Tak Seimbang pada Rotor' },
  isolation: { id: '18zS_l8SLGjvrNF4Zfa4ymut3uTiJ9i3l', title: 'Modul 9: Isolasi Getaran' },
  measurement: { id: '1S_tqChuQnN_ea6APY9B7PTM-QRbIBGWn', title: 'Modul 10: Alat Ukur Getaran' },
  modes: { id: '101JZj4sRgKEgocWW6jS8pTCoYfh9Ide9', title: 'Modul 11: Getaran Bebas Dua Derajat Kebebasan' },
  absorber: { id: '1GRHnr8oPXyKCBRfWbMPficAdZpDpxkJF', title: 'Modul 12: Dynamic Vibration Absorber' },
} as const;

export function source(key: keyof typeof materialSources, pages: string): string {
  const ref = materialSources[key];
  return `[${ref.title}, hlm. ${pages}](https://drive.google.com/file/d/${ref.id}/view)`;
}
