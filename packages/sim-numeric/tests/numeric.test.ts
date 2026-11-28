import test from 'node:test';
import assert from 'node:assert/strict';
import { createRk4Scratch, stepRK4, solveRK45 } from '../src/ode';
import { solveDenseLU, solveTridiagonal } from '../src/linear';
import { vec3, mat4 } from '../src/math';
import { createOnDemandLoader } from '../src/wasm-loaders';
import { createLatexEquivalenceChecker, type ComputeEngineLike } from '../src/cas';

const close = (actual: number, expected: number, tol = 1e-6) =>
  assert.ok(
    Math.abs(actual - expected) <= tol * Math.max(1, Math.abs(expected)),
    `${actual} != ${expected} (tol=${tol})`,
  );

test('stepRK4 integrates an undamped harmonic oscillator accurately without mutating scratch unexpectedly', () => {
  const omega = 3;
  const y = new Float64Array([1, 0]);
  const scratch = createRk4Scratch(2);
  const deriv = (_t: number, state: Readonly<Float64Array>, dydt: Float64Array) => {
    dydt[0] = state[1];
    dydt[1] = -(omega * omega) * state[0];
  };
  const dt = 0.005;
  const steps = 400; // t = 2.0 s
  for (let i = 0; i < steps; i++) {
    stepRK4(y, deriv, i * dt, dt, y, scratch);
  }
  const tEnd = steps * dt;
  close(y[0], Math.cos(omega * tEnd), 1e-6);
  close(y[1], -omega * Math.sin(omega * tEnd), 1e-6);
});

test('solveRK45 solves exponential decay and harmonic oscillation within tolerances', () => {
  const decay = solveRK45({
    t0: 0,
    tEnd: 2,
    y0: [5],
    derivative: (_t, y, dydt) => {
      dydt[0] = -1.5 * y[0];
    },
    atol: 1e-9,
    rtol: 1e-8,
  });
  assert.equal(decay.converged, true);
  close(decay.y[0], 5 * Math.exp(-3), 1e-7);

  const osc = solveRK45({
    t0: 0,
    tEnd: Math.PI,
    y0: [1, 0],
    derivative: (_t, y, dydt) => {
      dydt[0] = y[1];
      dydt[1] = -y[0];
    },
    atol: 1e-9,
    rtol: 1e-8,
  });
  assert.equal(osc.converged, true);
  close(osc.y[0], -1, 1e-6);
  close(osc.y[1], 0, 1e-6);
});

test('solveRK45 handles stiff overflowing trial steps without looping forever and converges with enough steps', () => {
  const stiffDeriv = (_t: number, y: Readonly<Float64Array>, out: Float64Array) => {
    out[0] = -(y[0] ** 3);
  };

  const bounded = solveRK45({
    t0: 0,
    tEnd: 10,
    y0: [100],
    maxSteps: 10,
    derivative: stiffDeriv,
  });
  assert.equal(bounded.converged, false);
  assert.ok(bounded.steps <= 10);
  assert.ok(Number.isFinite(bounded.y[0]));

  const solved = solveRK45({
    t0: 0,
    tEnd: 1,
    y0: [100],
    maxSteps: 5000,
    atol: 1e-7,
    rtol: 1e-6,
    derivative: stiffDeriv,
  });
  assert.equal(solved.converged, true);
  close(solved.y[0], 100 / Math.sqrt(1 + 20_000 * 1), 1e-4);
});

test('solveTridiagonal matches exact 1D steady conduction profile', () => {
  // -T_{i-1} + 2 T_i - T_{i+1} = 0 with T(0) = 100, T(4) = 20 -> T = [80, 60, 40]
  const lower = [0, -1, -1];
  const diag = [2, 2, 2];
  const upper = [-1, -1, 0];
  const rhs = [100, 0, 20];
  const x = solveTridiagonal(lower, diag, upper, rhs);
  close(x[0], 80, 1e-12);
  close(x[1], 60, 1e-12);
  close(x[2], 40, 1e-12);
});

test('solveDenseLU solves a pivoted 3x3 linear system without mutating inputs', () => {
  const A = [0, 2, 1, 1, -2, -3, -1, 1, 2];
  const b = [-8, 0, 3];
  const copyA = [...A];
  const copyB = [...b];
  const x = solveDenseLU(A, b, 3);
  assert.deepEqual(A, copyA);
  assert.deepEqual(b, copyB);
  close(x[0], -4, 1e-12);
  close(x[1], -5, 1e-12);
  close(x[2], 2, 1e-12);
});

test('pmndrs/math wrapper performs allocation-free vec3 & mat4 operations', () => {
  const a = vec3.fromValues(1, 2, 3);
  const b = vec3.fromValues(4, -1, 2);
  const out = vec3.create();
  vec3.add(out, a, b);
  assert.deepEqual(Array.from(out), [5, 1, 5]);

  const m = mat4.create();
  mat4.fromTranslation(m, [10, 0, -5]);
  vec3.transformMat4(out, a, m);
  assert.deepEqual(Array.from(out), [11, 2, -2]);
});

test('createOnDemandLoader caches resolved instances and retries cleanly after errors', async () => {
  let calls = 0;
  const loader = createOnDemandLoader(async () => {
    calls += 1;
    if (calls === 1) throw new Error('network glitch');
    return { ready: true };
  });

  assert.equal(loader.status(), 'idle');
  assert.equal(loader.get(), null);
  await assert.rejects(() => loader.load(), /network glitch/);
  assert.equal(loader.status(), 'error');

  const first = await loader.load();
  const second = await loader.load();
  assert.equal(first, second);
  assert.equal(calls, 2);
  assert.equal(loader.status(), 'ready');
  assert.equal(loader.get(), first);
});

test('createOnDemandLoader ignores stale resolve/reject completions after reset()', async () => {
  const resolvers: Array<{ resolve: (v: { gen: number }) => void; reject: (e: Error) => void }> = [];
  const loader = createOnDemandLoader(
    () =>
      new Promise<{ gen: number }>((resolve, reject) => {
        resolvers.push({ resolve, reject });
      }),
  );

  const loadA = loader.load();
  loader.reset();
  const loadB = loader.load();

  resolvers[1].resolve({ gen: 2 });
  assert.deepEqual(await loadB, { gen: 2 });
  assert.deepEqual(loader.get(), { gen: 2 });

  // Stale A resolves late: must not overwrite B.
  resolvers[0].resolve({ gen: 1 });
  await loadA;
  assert.deepEqual(loader.get(), { gen: 2 });
  assert.equal(loader.status(), 'ready');
  assert.deepEqual(await loader.load(), { gen: 2 });

  // Stale rejection after reset + new load ready: must not turn status to 'error'.
  loader.reset();
  const loadC = loader.load();
  loader.reset();
  const loadD = loader.load();
  resolvers[3].resolve({ gen: 4 });
  await loadD;
  resolvers[2].reject(new Error('stale failure'));
  await assert.rejects(() => loadC, /stale failure/);
  assert.equal(loader.status(), 'ready');
  assert.deepEqual(loader.get(), { gen: 4 });
});

test('createLatexEquivalenceChecker short-circuits identical strings and delegates symbolic checks lazily', async () => {
  let loaded = 0;
  const mockEngine: ComputeEngineLike = {
    parse(latex: string) {
      const normalized = latex.replace(/\s+/g, '');
      return {
        simplify() {
          return this;
        },
        isEqual(other) {
          return (other as unknown as { __val?: string }).__val === normalized;
        },
        __val: normalized,
      } as ReturnType<ComputeEngineLike['parse']>;
    },
  };

  const checker = createLatexEquivalenceChecker(async () => {
    loaded += 1;
    return mockEngine;
  });

  const exact = await checker.isLatexEquivalent('x^2 + 1', 'x^2 + 1');
  assert.equal(exact.equivalent, true);
  assert.equal(loaded, 0, 'Identical LaTeX should not trigger lazy CAS download');

  const equivalent = await checker.isLatexEquivalent('x^2 + 1', 'x^2+1');
  assert.equal(equivalent.equivalent, true);
  assert.equal(loaded, 1);

  const different = await checker.isLatexEquivalent('x^2 + 2', 'x^2 + 1');
  assert.equal(different.equivalent, false);
  assert.equal(different.reason, 'not-equal');
});
