/** MS2105 UTS 2 2025 no. 1. Left for B and up for A are positive. */
export const collarPulley = { massA: 3, massB: 8, force: 150, gravity: 10, targetSpeed: 2.5 } as const;
const { massA, massB, force, gravity, targetSpeed } = collarPulley;
export const aB = (force - 2 * massA * gravity) / (massB + 4 * massA);
export const aA = 2 * aB;
export const tension = massA * (gravity + aA);
export const targetTime = targetSpeed / aB;

export function collarState(inputTime: number) {
  const time = Math.max(0, Math.min(targetTime, Number.isFinite(inputTime) ? inputTime : 0));
  const xB = (aB / 2) * time ** 2;
  return { time, xB, yA: 2 * xB, vB: aB * time, vA: aA * time, aB, aA, tension };
}

/** Pixel-space geometry for the schematic. The relative displacement scale is shared. */
export function collarDiagram(s: ReturnType<typeof collarState>) {
  const collarX = 220 - 60 * s.xB, blockTop = 258 - 60 * s.yA;
  const anchorX = 470, movingY = 115, movingRadius = 13, fixedX = 416, fixedY = 145, fixedRadius = 17;
  const upper = movingY - movingRadius, lower = movingY + movingRadius, hangingX = fixedX + fixedRadius;
  const cable = `M ${anchorX} ${upper} H ${collarX} A ${movingRadius} ${movingRadius} 0 0 0 ${collarX} ${lower} H ${fixedX} A ${fixedRadius} ${fixedRadius} 0 0 1 ${hangingX} ${fixedY} V ${blockTop}`;
  const straightCableLength = anchorX - collarX + fixedX - collarX + blockTop - fixedY;
  return { collarX, blockTop, anchorX, movingY, movingRadius, fixedX, fixedY, fixedRadius, upper, hangingX, cable, straightCableLength };
}
