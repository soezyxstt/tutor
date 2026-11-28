import test from 'node:test';
import assert from 'node:assert/strict';
import { act, createElement, StrictMode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createRoot, extend } from '@react-three/fiber';
import * as THREE from 'three';
import Spatial, { supportsWebGL2 } from '../src/simulations/spatial';
import { SpatialLabels } from '../src/simulations/spatial-label';
import type { DiagramMathLabel, DiagramMathLayerHandle } from '@tutor/core';

async function withCanvas(getContext: (kind: string, options: unknown) => unknown, run: () => void | Promise<void>) {
  const keys = ['document', 'getComputedStyle', 'IS_REACT_ACT_ENVIRONMENT'] as const;
  const descriptors = keys.map(key => Object.getOwnPropertyDescriptor(globalThis, key));
  Object.defineProperty(globalThis, 'document', { configurable: true, value: {
    documentElement: {},
    createElement: (tag: string) => {
      assert.equal(tag, 'canvas');
      return { getContext };
    },
  } });
  Object.defineProperty(globalThis, 'getComputedStyle', { configurable: true, value: () => ({ getPropertyValue: () => '#f0f3fa' }) });
  Object.defineProperty(globalThis, 'IS_REACT_ACT_ENVIRONMENT', { configurable: true, value: true });
  try {
    await run();
  } finally {
    keys.forEach((key, index) => {
      const descriptor = descriptors[index];
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else Reflect.deleteProperty(globalThis, key);
    });
  }
}

test('no WebGL renders the translated fallback without mounting a failed Canvas subtree', async () => {
  for (const locale of ['id', 'en'] as const) {
    for (const unavailable of [() => null, () => { throw new Error('GPU disabled'); }]) {
      await withCanvas(unavailable, () => {
        const html = renderToStaticMarkup(createElement(Spatial, { kind: 'orifice', locale }));
        assert.ok(html.includes('role="status"'));
        assert.ok(html.includes(locale === 'id' ? 'Pilih 2D untuk melanjutkan.' : 'Select 2D to continue.'));
        assert.ok(!html.includes('<canvas'), 'The fallback must bypass R3F initialization and teardown, not sit inside a canvas');
      });
    }
  }
});

test('the WebGL2 probe releases its own context and tolerates an unavailable release extension', async () => {
  const requests: Array<[string, unknown]> = [];
  const extensions: string[] = [];
  let releases = 0;
  await withCanvas((kind, options) => {
    requests.push([kind, options]);
    return { getExtension: (extension: string) => {
      extensions.push(extension);
      return { loseContext: () => { releases += 1; } };
    } };
  }, () => assert.equal(supportsWebGL2(), true));
  assert.deepEqual(requests, [['webgl2', { alpha: true, antialias: true, powerPreference: 'high-performance' }]]);
  assert.deepEqual(extensions, ['WEBGL_lose_context']);
  assert.equal(releases, 1, 'The detached probe must release its context before the real Canvas mounts');

  await withCanvas(() => ({ getExtension: () => null }), () => assert.equal(supportsWebGL2(), true));
  await withCanvas(() => ({ getExtension: () => { throw new Error('Extension disabled'); } }), () => assert.equal(supportsWebGL2(), true));
});

test('3D math labels follow the camera and theme without raster textures or nested DOM roots', async () => {
  extend(THREE);
  let latest: readonly DiagramMathLabel[] = [];
  let cleared = 0;
  const layer: { current: DiagramMathLayerHandle | null } = { current: {
    setLabels: labels => { latest = labels; },
    clear: () => { latest = []; cleared += 1; },
  } };
  await withCanvas(() => { throw new Error('Math labels must not create a raster canvas'); }, async () => {
    for (let mount = 0; mount < 2; mount += 1) {
      const canvas = {} as HTMLCanvasElement;
      const scene = new THREE.Scene();
      const renderer = { domElement: canvas, render() {}, setSize() {}, setPixelRatio() {}, shadowMap: {} } as unknown as THREE.WebGLRenderer;
      const root = createRoot(canvas);
      await root.configure({ gl: renderer, scene, dpr: 1, frameloop: 'never', size: { width: 400, height: 260, top: 0, left: 0 }, camera: { fov: 39 } });
      const label = (foreground: string) => createElement(StrictMode, null, createElement(SpatialLabels, {
        labels: [{ id: 'jet-diameter', label: 'd₂', tex: 'd_2', position: [0.65, -0.15, 0.6] }], layer, foreground,
      }));
      let store: ReturnType<typeof root.render>;
      act(() => { store = root.render(label('#172344')); });
      act(() => { store!.getState().advance(0); });
      assert.equal(scene.children.length, 0, 'Label rendering must not add sprites or textures to the scene');
      assert.equal(latest.length, 1);
      assert.equal(latest[0].tex, 'd_2');
      assert.equal(latest[0].color, '#172344');
      assert.ok(latest[0].x > 200 && latest[0].x < 400);
      assert.ok(latest[0].y > 130 && latest[0].y < 260);
      const x = latest[0].x;
      const camera = store!.getState().camera;
      camera.position.set(1, 0, 5);
      camera.lookAt(0, 0, 0);
      camera.updateMatrixWorld();
      act(() => { store!.getState().advance(1); });
      assert.notEqual(latest[0].x, x, 'The HTML label follows the same world point while orbiting');
      act(() => { root.render(label('#e7efff')); });
      act(() => { store!.getState().advance(2); });
      assert.equal(latest[0].color, '#e7efff');
      const before = cleared;
      act(() => { root.unmount(); });
      assert.ok(cleared > before, 'Leaving the 3D view clears the attached HTML labels');
      assert.equal(latest.length, 0);
    }
  });
});
