import test from 'node:test';
import assert from 'node:assert/strict';
import { act, createElement } from 'react';
import { createRoot, extend } from '@react-three/fiber';
import * as THREE from 'three';
import * as sim3dBarrel from '../src/index';
import {
  probeWebGPUAdapter,
  supportsWebGL2,
  supportsWebGPU,
} from '../src/capabilities';
import { buildSurfaceGeometryData } from '../src/surface-plot';
import { VectorField3D, writeVectorFieldMatrices } from '../src/vector-field';
import { buildSlicePlaneData } from '../src/slice-plane';
import { detectComputeBackend, stepDiffusion2DCpu } from '../src/tsl-compute';

test('supportsWebGL2 returns false in non-DOM environment and releases probe context when available', () => {
  assert.equal(supportsWebGL2(), false);

  const prevDoc = Object.getOwnPropertyDescriptor(globalThis, 'document');
  let lost = 0;
  Object.defineProperty(globalThis, 'document', {
    configurable: true,
    value: {
      createElement: () => ({
        getContext: () => ({
          getExtension: () => ({
            loseContext: () => {
              lost += 1;
            },
          }),
        }),
      }),
    },
  });
  try {
    assert.equal(supportsWebGL2(), true);
    assert.equal(lost, 1);
  } finally {
    if (prevDoc) Object.defineProperty(globalThis, 'document', prevDoc);
    else Reflect.deleteProperty(globalThis, 'document');
  }
});

test('supportsWebGPU and probeWebGPUAdapter handle missing and available navigator.gpu safely', async () => {
  const prevNav = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  Object.defineProperty(globalThis, 'navigator', {
    configurable: true,
    value: {},
  });
  try {
    assert.equal(supportsWebGPU(), false);
    assert.equal(await probeWebGPUAdapter(), false);
  } finally {
    if (prevNav) Object.defineProperty(globalThis, 'navigator', prevNav);
    else Reflect.deleteProperty(globalThis, 'navigator');
  }

  Object.defineProperty(globalThis, 'navigator', {
    configurable: true,
    value: {
      gpu: {
        requestAdapter: async () => ({ name: 'mock-adapter' }),
      },
    },
  });
  try {
    assert.equal(supportsWebGPU(), true);
    assert.equal(await probeWebGPUAdapter(), true);
  } finally {
    if (prevNav) Object.defineProperty(globalThis, 'navigator', prevNav);
    else Reflect.deleteProperty(globalThis, 'navigator');
  }
});

test('buildSurfaceGeometryData computes bounds, colors, and skips non-finite holes', () => {
  const data = buildSurfaceGeometryData({
    fn: (x, y) => (Math.abs(x) < 0.01 && Math.abs(y) < 0.01 ? Number.NaN : x * x + y * y),
    xDomain: [-1, 1],
    yDomain: [-1, 1],
    resolution: 4,
  });
  assert.equal(data.positions.length, 25 * 3);
  assert.equal(data.colors.length, 25 * 3);
  // Center vertex (2,2) is NaN so the 4 adjacent quads are omitted: 16 - 4 = 12 quads.
  assert.equal(data.validQuadCount, 12);
  assert.ok(data.zMax > data.zMin);
});

test('writeVectorFieldMatrices fills 4x4 matrices without allocations and zeroes tiny vectors', () => {
  const out = new Float32Array(2 * 16);
  const active = writeVectorFieldMatrices(
    [
      { origin: [0, 0, 0], vector: [0, 2, 0] },
      { origin: [1, 1, 1], vector: [0, 0, 0] },
    ],
    out,
  );
  assert.equal(active, 1);
  // First sample has non-zero scale/translation; second sample is zeroed.
  assert.ok(out[5] > 0);
  assert.equal(out[16 + 5], 0);
});

test('buildSlicePlaneData places vertices on the chosen orthogonal axis', () => {
  const slice = buildSlicePlaneData({
    axis: 'z',
    position: 0.75,
    size: 2,
    resolution: 4,
    evaluate: (x, y, z) => x + y + z,
  });
  for (let i = 0; i < slice.positions.length; i += 3) {
    assert.equal(slice.positions[i + 2], 0.75);
  }
});

test('tsl-compute is excluded from barrel index.ts and falls back cleanly to CPU diffusion', async () => {
  assert.equal('detectComputeBackend' in sim3dBarrel, false);
  assert.equal('stepDiffusion2DCpu' in sim3dBarrel, false);

  const backend = await detectComputeBackend();
  assert.equal(backend, 'cpu-fallback');

  const current = new Float64Array([
    100, 100, 100,
    100, 0, 100,
    100, 100, 100,
  ]);
  const next = new Float64Array(9);
  stepDiffusion2DCpu(current, next, { cols: 3, rows: 3, fourier: 0.25 });
  // Center node becomes average of its 4 neighbors (100) when fourier = 0.25.
  assert.equal(next[4], 100);
  assert.equal(next[0], 100);
});

test('VectorField3D invalidates demand frameloop when same-length samples change', async () => {
  extend(THREE);
  const prevAct = Object.getOwnPropertyDescriptor(globalThis, 'IS_REACT_ACT_ENVIRONMENT');
  const prevRaf = Object.getOwnPropertyDescriptor(globalThis, 'requestAnimationFrame');
  const prevCaf = Object.getOwnPropertyDescriptor(globalThis, 'cancelAnimationFrame');
  Object.defineProperty(globalThis, 'IS_REACT_ACT_ENVIRONMENT', { configurable: true, value: true });
  let rafCallback: FrameRequestCallback | null = null;
  let rafCalls = 0;
  Object.defineProperty(globalThis, 'requestAnimationFrame', {
    configurable: true,
    value: (cb: FrameRequestCallback) => {
      rafCalls += 1;
      rafCallback = cb;
      return rafCalls;
    },
  });
  Object.defineProperty(globalThis, 'cancelAnimationFrame', {
    configurable: true,
    value: () => {
      rafCallback = null;
    },
  });
  const canvas = {} as HTMLCanvasElement;
  const scene = new THREE.Scene();
  let renderCalls = 0;
  const renderer = {
    domElement: canvas,
    render() {
      renderCalls += 1;
    },
    setSize() {},
    setPixelRatio() {},
    shadowMap: {},
  } as unknown as THREE.WebGLRenderer;
  const root = createRoot(canvas);
  try {
    await root.configure({
      gl: renderer,
      scene,
      dpr: 1,
      frameloop: 'demand',
      size: { width: 320, height: 240, top: 0, left: 0 },
    });
    let store: ReturnType<typeof root.render>;
    act(() => {
      store = root.render(
        createElement(VectorField3D, {
          samples: [{ origin: [0, 0, 0], vector: [0, 1, 0] }],
        }),
      );
    });
    // Flush the initial demand frame so the loop goes idle (frames === 0).
    while (rafCallback) {
      const cb = rafCallback;
      rafCallback = null;
      cb(16);
    }
    const rendersBefore = renderCalls;
    assert.equal(store!.getState().internal.frames, 0);

    act(() => {
      root.render(
        createElement(VectorField3D, {
          samples: [{ origin: [0, 0, 0], vector: [1, 0, 0] }],
        }),
      );
    });
    assert.ok(
      store!.getState().internal.frames > 0,
      'Updating same-length vector samples must call invalidate() in demand mode',
    );
    while (rafCallback) {
      const cb = rafCallback;
      rafCallback = null;
      cb(32);
    }
    assert.ok(
      renderCalls > rendersBefore,
      'Flushing the invalidated demand frame must trigger a new WebGL render',
    );
  } finally {
    act(() => {
      root.unmount();
    });
    if (prevAct) Object.defineProperty(globalThis, 'IS_REACT_ACT_ENVIRONMENT', prevAct);
    else Reflect.deleteProperty(globalThis, 'IS_REACT_ACT_ENVIRONMENT');
    if (prevRaf) Object.defineProperty(globalThis, 'requestAnimationFrame', prevRaf);
    else Reflect.deleteProperty(globalThis, 'requestAnimationFrame');
    if (prevCaf) Object.defineProperty(globalThis, 'cancelAnimationFrame', prevCaf);
    else Reflect.deleteProperty(globalThis, 'cancelAnimationFrame');
  }
});
