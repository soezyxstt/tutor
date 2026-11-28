export const stopTime: number;
export const radius: number;
export const wheelRadius: number;
export function rollingState(t: number): {
  t: number; xA: number; xB: number; angle: number; aA: number; aB: number;
  alpha: number; vA: number; vB: number; omega: number; vContact: number; aContactX: number; aContactY: number; f: number;
};
