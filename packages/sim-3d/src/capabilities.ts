/**
 * Probe WebGL2 support using a detached canvas and immediately release the
 * probe context so it never consumes a GPU context slot needed by the real
 * Three.js scene.
 */
export function supportsWebGL2(): boolean {
  if (typeof document === 'undefined') return false;
  let context: WebGL2RenderingContext | null = null;
  try {
    context = document.createElement('canvas').getContext('webgl2', {
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    return context !== null;
  } catch {
    return false;
  } finally {
    try {
      context?.getExtension('WEBGL_lose_context')?.loseContext();
    } catch {
      // Context-release extensions are optional; detection is still valid.
    }
  }
}

interface NavigatorWithGpu {
  gpu?: {
    requestAdapter?: () => Promise<unknown | null>;
  };
}

/**
 * Synchronous check for WebGPU API availability (`navigator.gpu`).
 * Use `probeWebGPUAdapter()` when an async adapter check is needed before
 * initializing a Three.js WebGPU / TSL renderer.
 */
export function supportsWebGPU(): boolean {
  if (typeof navigator === 'undefined') return false;
  return Boolean((navigator as NavigatorWithGpu).gpu);
}

/**
 * Asynchronous check that verifies a usable WebGPU adapter can be acquired.
 */
export async function probeWebGPUAdapter(): Promise<boolean> {
  if (!supportsWebGPU()) return false;
  try {
    const gpu = (navigator as NavigatorWithGpu).gpu;
    const adapter = await gpu?.requestAdapter?.();
    return adapter != null;
  } catch {
    return false;
  }
}
