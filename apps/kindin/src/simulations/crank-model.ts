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
