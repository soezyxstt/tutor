export const crankRadius = 0.08;
export const connectingRod = 0.24;

/** SI, +x right, +y up, and positive angle counterclockwise. Right assembly branch. */
export function sliderCrank(theta: number, omega: number) {
  const r = crankRadius, l = connectingRod;
  const s = Math.sin(theta), c = Math.cos(theta);
  const bx = r * c, by = r * s;
  const dx = Math.sqrt(l * l - by * by);
  const x = bx + dx;
  const dxdTheta = -r * s - r * r * s * c / dx;
  const d2xdTheta2 = -r * c - r * r * (c * c - s * s) / dx - (r * r * s * c) ** 2 / dx ** 3;
  return { bx, by, x, v: omega * dxdTheta, a: omega ** 2 * d2xdTheta2 };
}

type XY = readonly [number, number];

export interface CrankPoint {
  id: 'O' | 'B' | 'G' | 'C';
  position: XY;
  velocity: XY;
  acceleration: XY;
}

export function crankPoints(theta: number, omega: number): CrankPoint[] {
  const f = sliderCrank(theta, omega);
  const vBx = -omega * f.by, vBy = omega * f.bx;
  const aBx = -(omega ** 2) * f.bx, aBy = -(omega ** 2) * f.by;
  return [
    { id: 'O', position: [0, 0], velocity: [0, 0], acceleration: [0, 0] },
    { id: 'B', position: [f.bx, f.by], velocity: [vBx, vBy], acceleration: [aBx, aBy] },
    { id: 'G', position: [(f.bx + f.x) / 2, f.by / 2], velocity: [(vBx + f.v) / 2, vBy / 2], acceleration: [(aBx + f.a) / 2, aBy / 2] },
    { id: 'C', position: [f.x, 0], velocity: [f.v, 0], acceleration: [f.a, 0] },
  ];
}

export const fullTurn = 2 * Math.PI;
export type CrankPlayback = 'ping-pong' | 'forward';
export interface CrankCursor { phase: number; direction: -1 | 1 }

/** Advance a transport cursor, not the physical model. During rewind forward-time vectors are unchanged. */
export function advanceCrank(cursor: CrankCursor, distance: number, mode: CrankPlayback): CrankCursor {
  const step = Math.max(0, distance);
  if (mode === 'forward') return { phase: (cursor.phase + step) % fullTurn, direction: 1 };
  const length = 2 * fullTurn;
  const travel = ((cursor.direction > 0 ? cursor.phase : length - cursor.phase) + step) % length;
  return travel < fullTurn ? { phase: travel, direction: 1 } : { phase: length - travel, direction: -1 };
}
