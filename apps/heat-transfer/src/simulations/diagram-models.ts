/** Complementary error function: Abramowitz–Stegun 7.1.26, absolute error <= 1.5e-7.
 * https://personal.math.ubc.ca/~cbm/aands/page_299.htm
 */
export function complementaryErrorFunction(value: number): number {
  if (value === 0) return 1;
  const x = Math.abs(value);
  const t = 1 / (1 + 0.3275911 * x);
  const tail = t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429)))) * Math.exp(-x * x);
  return value < 0 ? 2 - tail : tail;
}

/** (w-w_i)/(w_s-w_i), with eta=x/(2*sqrt(D*t)); the SVG is a schematic at one t>0. */
export function normalizedDiffusionProfile() {
  return Array.from({ length: 65 }, (_, index) => {
    const eta = 3 * index / 64;
    return { eta, fraction: complementaryErrorFunction(eta) };
  });
}
