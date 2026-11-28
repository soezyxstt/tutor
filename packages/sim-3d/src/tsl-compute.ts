import { probeWebGPUAdapter } from './capabilities';

export type ComputeBackend = 'webgpu-tsl' | 'cpu-fallback';

/**
 * Detect whether Three.js TSL / WebGPU compute is usable on the current
 * device, falling back cleanly to `'cpu-fallback'` on WebGL2-only browsers,
 * headless environments, or when `three/tsl` is unavailable.
 *
 * Exported exclusively via `@tutor/sim-3d/tsl` so standard WebGL2 scenes never
 * bundle `three/tsl` or WebGPU compute code.
 */
export async function detectComputeBackend(): Promise<ComputeBackend> {
  const hasWebGPU = await probeWebGPUAdapter();
  if (!hasWebGPU) return 'cpu-fallback';
  try {
    const tsl = await import('three/tsl');
    return tsl ? 'webgpu-tsl' : 'cpu-fallback';
  } catch {
    return 'cpu-fallback';
  }
}

export interface DiffusionStepOptions {
  cols: number;
  rows: number;
  /** Dimensionless Fourier number `alpha * dt / dx^2` (stable when <= 0.25). */
  fourier: number;
}

/**
 * Explicit 2D finite-difference heat-diffusion step on `Float64Array` used as
 * the deterministic CPU fallback alongside WebGPU/TSL compute shaders.
 * Boundary cells are held fixed (Dirichlet boundary conditions).
 */
export function stepDiffusion2DCpu(
  current: Readonly<Float64Array>,
  next: Float64Array,
  { cols, rows, fourier }: DiffusionStepOptions,
): Float64Array {
  const r = Math.max(0, Math.min(0.25, fourier));
  next.set(current);
  for (let j = 1; j < rows - 1; j++) {
    const row = j * cols;
    for (let i = 1; i < cols - 1; i++) {
      const idx = row + i;
      const center = current[idx];
      const laplacian =
        current[idx - 1] +
        current[idx + 1] +
        current[idx - cols] +
        current[idx + cols] -
        4 * center;
      next[idx] = center + r * laplacian;
    }
  }
  return next;
}
