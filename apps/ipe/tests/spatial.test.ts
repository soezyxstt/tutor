import test from 'node:test';
import assert from 'node:assert/strict';
import { act, createElement, StrictMode, type ComponentProps } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createRoot, extend } from '@react-three/fiber';
import * as THREE from 'three';
import Spatial, { SpatialScene, supportsWebGL2 } from '../src/simulations/spatial';
import { SpatialLabels } from '../src/simulations/spatial-label';
import type { DiagramMathLabel, DiagramMathLayerHandle } from '@tutor/core';
import { flowParticles, flowProfile } from '../src/simulations/motion-models';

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

async function withScene(run: (scene: THREE.Scene, render: (props: ComponentProps<typeof SpatialScene>) => void, advance: (time: number) => void) => void) {
  extend(THREE);
  await withCanvas(() => { throw new Error('Scene tests use the supplied renderer'); }, async () => {
    const canvas = {} as HTMLCanvasElement;
    const scene = new THREE.Scene();
    const renderer = { domElement: canvas, render() {}, setSize() {}, setPixelRatio() {}, shadowMap: {} } as unknown as THREE.WebGLRenderer;
    const root = createRoot(canvas);
    await root.configure({ gl: renderer, scene, dpr: 1, frameloop: 'never', size: { width: 400, height: 260, top: 0, left: 0 } });
    let store: ReturnType<typeof root.render>;
    const advance = (time: number) => {
      act(() => { store!.getState().advance(time); });
      scene.updateMatrixWorld(true);
    };
    const render = (props: ComponentProps<typeof SpatialScene>) => {
      act(() => { store = root.render(createElement(StrictMode, null, createElement(SpatialScene, props))); });
      advance(0);
    };
    try {
      run(scene, render, advance);
    } finally {
      act(() => { root.unmount(); });
    }
  });
}

const named = (scene: THREE.Scene, name: string) => {
  const object = scene.getObjectByName(name);
  assert.ok(object, `The rendered scene contains ${name}`);
  return object;
};
const transform = (object: THREE.Object3D) => object.matrixWorld.toArray();
const near = (actual: number, expected: number) => assert.ok(Math.abs(actual - expected) < 1e-10, `${actual} must equal ${expected}`);

test('position scenes move their physical part from shared-clock props, keep the supports fixed, and honor pause/reset', async () => {
  for (const model of [
    { kind: 'encoder', moving: 'encoder-disc', fixed: 'encoder-reader', value: 90 },
    { kind: 'resolver', moving: 'resolver-rotor', fixed: 'resolver-stator', value: 90 },
    { kind: 'lvdt', moving: 'lvdt-core', fixed: 'lvdt-windings', value: 10 },
  ]) {
    await withScene((scene, render, advance) => {
      render({ kind: model.kind, value: 0, marks: 8 });
      const moving = named(scene, model.moving), fixed = named(scene, model.fixed);
      const initial = transform(moving), support = transform(fixed);
      const supportChildren: number[][] = [];
      fixed.traverse(child => supportChildren.push(transform(child)));
      if (model.kind === 'encoder') {
        near(fixed.position.x, 1.48);
        assert.ok(named(scene, 'encoder-mark-1').position.y < 0, 'Marks follow the same angular ordering as the mirrored 2D pattern');
      }

      render({ kind: model.kind, value: model.value, marks: 8 });
      assert.equal(named(scene, model.moving), moving, 'Updating the clock moves the existing physical part');
      assert.notDeepEqual(transform(moving), initial);
      assert.deepEqual(transform(fixed), support);
      const afterSupportChildren: number[][] = [];
      fixed.traverse(child => afterSupportChildren.push(transform(child)));
      assert.deepEqual(afterSupportChildren, supportChildren, 'Stator windings and the optical reader stay fixed');
      if (model.kind === 'lvdt') near(moving.position.x, 0.7);
      else near(moving.rotation.z, Math.PI / 2);

      const paused = transform(moving);
      render({ kind: model.kind, value: model.value, marks: 8 });
      advance(100);
      assert.deepEqual(transform(moving), paused, 'Advancing renderer time alone cannot move a paused parent clock');
      render({ kind: model.kind, value: 0, marks: 8 });
      assert.deepEqual(transform(moving), initial, 'Resetting the shared value restores the initial physical position');
    });
  }
});

test('flow particles use the same profile and parent time as 2D, move through the opening, and stop at zero flow', async () => {
  for (const venturi of [true, false]) {
    await withScene((scene, render, advance) => {
      const beta = 0.3, jetBeta = venturi ? beta : 0.22;
      const nodes = flowProfile(beta, jetBeta, venturi);
      const kind = venturi ? 'venturi' : 'orifice';
      const initial = flowParticles(nodes, 0.1, 0.4, 0);
      render({ kind, beta, jetBeta, flowParticles: initial });
      const packet = named(scene, 'flow-packet-0'), start = transform(packet);
      const wall = named(scene, 'flow-wall'), wallStart = transform(wall);
      const moved = flowParticles(nodes, 0.1, 0.4, 0.15);
      render({ kind, beta, jetBeta, flowParticles: moved });
      assert.equal(named(scene, 'flow-packet-0'), packet);
      assert.notDeepEqual(transform(packet), start, 'Changing the shared flow time moves actual 3D particles');
      assert.deepEqual(transform(wall), wallStart);

      for (const [i, point] of moved.entries()) {
        for (const [j, lane] of [-0.55, 0, 0.55].entries()) {
          const particle = named(scene, `flow-particle-${i}-${j}`);
          const world = particle.getWorldPosition(new THREE.Vector3());
          near(world.x, 4 * point.x - 2);
          near(world.y, 0.04 * point.radius);
          near(world.z, lane * point.radius);
          assert.ok(Math.hypot(world.y, world.z) + particle.scale.x < point.radius, 'The complete particle remains inside the local stream radius');
        }
      }
      if (venturi) {
        for (let i = 0; i < nodes.length - 1; i++) {
          const mesh = named(scene, `flow-wall-segment-${i}`) as THREE.Mesh<THREE.CylinderGeometry>;
          const { radiusTop, radiusBottom, height } = mesh.geometry.parameters;
          near(radiusTop, nodes[i].radius);
          near(radiusBottom, nodes[i + 1].radius);
          near(height, 4 * (nodes[i + 1].x - nodes[i].x));
          near(mesh.position.x - height / 2, 4 * nodes[i].x - 2);
          near(mesh.position.x + height / 2, 4 * nodes[i + 1].x - 2);
        }
      } else {
        const plate = named(scene, 'orifice-plate');
        const faces = plate.children.filter(child => (child as THREE.Mesh).geometry instanceof THREE.RingGeometry) as THREE.Mesh<THREE.RingGeometry>[];
        assert.equal(faces.length, 2);
        near(faces[0].position.x, 4 * 0.48 - 2);
        near(faces[1].position.x, 4 * 0.52 - 2);
        assert.ok(faces.every(face => face.geometry.parameters.innerRadius === beta));
      }

      const paused = transform(packet);
      advance(100);
      assert.deepEqual(transform(packet), paused, 'The scene has no second clock that could advance paused flow');
      render({ kind, beta, jetBeta, flowParticles: initial });
      assert.deepEqual(transform(packet), start, 'Reset returns every packet to the parent initial state');
      render({ kind, beta, jetBeta, flowParticles: flowParticles(nodes, 0.1, 0, 200) });
      assert.deepEqual(transform(packet), start, 'Zero upstream velocity leaves particle positions unchanged at later times');
    });
  }
});
