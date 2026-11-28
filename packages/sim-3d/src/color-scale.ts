export type ColorRampName = 'thermal' | 'viridis' | 'diverging';

const RAMPS: Record<ColorRampName, ReadonlyArray<readonly [number, number, number]>> = {
  thermal: [
    [0.09, 0.13, 0.38],
    [0.52, 0.17, 0.45],
    [0.85, 0.36, 0.2],
    [0.98, 0.78, 0.28],
  ],
  viridis: [
    [0.26, 0.01, 0.33],
    [0.2, 0.37, 0.55],
    [0.13, 0.67, 0.51],
    [0.95, 0.9, 0.16],
  ],
  diverging: [
    [0.13, 0.35, 0.72],
    [0.88, 0.9, 0.92],
    [0.75, 0.17, 0.18],
  ],
};

/**
 * Sample linear RGB `[r, g, b]` in `[0, 1]` for a normalized scalar `t in [0, 1]`.
 * Kept dependency-free so `@tutor/sim-3d` never requires `d3-scale-chromatic`.
 */
export function sampleRgbRamp(
  ramp: ColorRampName,
  t: number,
  out: [number, number, number] = [0, 0, 0],
): [number, number, number] {
  const stops = RAMPS[ramp] ?? RAMPS.thermal;
  const clamped = Math.max(0, Math.min(1, Number.isFinite(t) ? t : 0));
  const scaled = clamped * (stops.length - 1);
  const idx = Math.min(stops.length - 2, Math.floor(scaled));
  const frac = scaled - idx;
  const a = stops[idx];
  const b = stops[idx + 1];
  out[0] = a[0] + (b[0] - a[0]) * frac;
  out[1] = a[1] + (b[1] - a[1]) * frac;
  out[2] = a[2] + (b[2] - a[2]) * frac;
  return out;
}
