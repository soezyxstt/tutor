export type OdeDerivative = (
  t: number,
  y: Readonly<Float64Array>,
  dydt: Float64Array,
) => void;

export interface Rk4Scratch {
  k1: Float64Array;
  k2: Float64Array;
  k3: Float64Array;
  k4: Float64Array;
  tmp: Float64Array;
}

/** Pre-allocate reusable buffers for allocation-free 60fps RK4 stepping. */
export function createRk4Scratch(dimension: number): Rk4Scratch {
  return {
    k1: new Float64Array(dimension),
    k2: new Float64Array(dimension),
    k3: new Float64Array(dimension),
    k4: new Float64Array(dimension),
    tmp: new Float64Array(dimension),
  };
}

/**
 * Advance an N-dimensional ODE system `dy/dt = f(t, y)` by one classical
 * fourth-order Runge-Kutta step `dt`, writing the next state into `out`.
 * `out` may alias `y` for in-place updates.
 */
export function stepRK4(
  y: Readonly<Float64Array>,
  derivative: OdeDerivative,
  t: number,
  dt: number,
  out: Float64Array,
  scratch: Rk4Scratch = createRk4Scratch(y.length),
): Float64Array {
  const n = y.length;
  const half = 0.5 * dt;
  const { k1, k2, k3, k4, tmp } = scratch;

  derivative(t, y, k1);

  for (let i = 0; i < n; i++) tmp[i] = y[i] + half * k1[i];
  derivative(t + half, tmp, k2);

  for (let i = 0; i < n; i++) tmp[i] = y[i] + half * k2[i];
  derivative(t + half, tmp, k3);

  for (let i = 0; i < n; i++) tmp[i] = y[i] + dt * k3[i];
  derivative(t + dt, tmp, k4);

  const sixth = dt / 6;
  for (let i = 0; i < n; i++) {
    out[i] = y[i] + sixth * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]);
  }
  return out;
}

export interface Rk45Options {
  t0: number;
  tEnd: number;
  y0: ArrayLike<number>;
  derivative: OdeDerivative;
  atol?: number;
  rtol?: number;
  initialStep?: number;
  maxSteps?: number;
  /** Maximum total step attempts (accepted + rejected) before aborting. */
  maxAttempts?: number;
}

export interface Rk45Result {
  t: number;
  y: Float64Array;
  steps: number;
  converged: boolean;
}

/**
 * Adaptive Dormand-Prince RK4(5) integrator for moderately stiff or varying-rate
 * engineering ODEs. Returns the final state at `tEnd`.
 */
export function solveRK45({
  t0,
  tEnd,
  y0,
  derivative,
  atol = 1e-8,
  rtol = 1e-6,
  initialStep,
  maxSteps = 10_000,
  maxAttempts = Math.max(maxSteps * 10, maxSteps + 100),
}: Rk45Options): Rk45Result {
  const n = y0.length;
  const y = Float64Array.from(y0);
  const direction = tEnd >= t0 ? 1 : -1;
  if (t0 === tEnd) return { t: t0, y, steps: 0, converged: true };

  let t = t0;
  let h = initialStep
    ? Math.abs(initialStep) * direction
    : (tEnd - t0) / 100;
  const minStep = 1e-14;

  const k1 = new Float64Array(n);
  const k2 = new Float64Array(n);
  const k3 = new Float64Array(n);
  const k4 = new Float64Array(n);
  const k5 = new Float64Array(n);
  const k6 = new Float64Array(n);
  const k7 = new Float64Array(n);
  const tmp = new Float64Array(n);
  const yNext = new Float64Array(n);

  derivative(t, y, k1);
  for (let i = 0; i < n; i++) {
    if (!Number.isFinite(y[i]) || !Number.isFinite(k1[i])) {
      return { t, y, steps: 0, converged: false };
    }
  }

  let steps = 0;
  let attempts = 0;
  while (
    steps < maxSteps &&
    attempts < maxAttempts &&
    (direction > 0 ? t < tEnd : t > tEnd)
  ) {
    attempts += 1;
    if (!Number.isFinite(h) || Math.abs(h) < minStep) break;

    if (direction > 0 ? t + h > tEnd : t + h < tEnd) {
      h = tEnd - t;
    }

    for (let i = 0; i < n; i++) tmp[i] = y[i] + h * (1 / 5) * k1[i];
    derivative(t + h * (1 / 5), tmp, k2);

    for (let i = 0; i < n; i++) {
      tmp[i] = y[i] + h * ((3 / 40) * k1[i] + (9 / 40) * k2[i]);
    }
    derivative(t + h * (3 / 10), tmp, k3);

    for (let i = 0; i < n; i++) {
      tmp[i] =
        y[i] +
        h * ((44 / 45) * k1[i] - (56 / 15) * k2[i] + (32 / 9) * k3[i]);
    }
    derivative(t + h * (4 / 5), tmp, k4);

    for (let i = 0; i < n; i++) {
      tmp[i] =
        y[i] +
        h *
          ((19372 / 6561) * k1[i] -
            (25360 / 2187) * k2[i] +
            (64448 / 6561) * k3[i] -
            (212 / 729) * k4[i]);
    }
    derivative(t + h * (8 / 9), tmp, k5);

    for (let i = 0; i < n; i++) {
      tmp[i] =
        y[i] +
        h *
          ((9017 / 3168) * k1[i] -
            (355 / 33) * k2[i] +
            (46732 / 5247) * k3[i] +
            (49 / 176) * k4[i] -
            (5103 / 18656) * k5[i]);
    }
    derivative(t + h, tmp, k6);

    let stageFinite = true;
    for (let i = 0; i < n; i++) {
      const nextVal =
        y[i] +
        h *
          ((35 / 384) * k1[i] +
            (500 / 1113) * k3[i] +
            (125 / 192) * k4[i] -
            (2187 / 6784) * k5[i] +
            (11 / 84) * k6[i]);
      if (!Number.isFinite(nextVal)) {
        stageFinite = false;
        break;
      }
      yNext[i] = nextVal;
    }

    if (!stageFinite) {
      h *= 0.25;
      continue;
    }

    derivative(t + h, yNext, k7);

    let errNorm = 0;
    for (let i = 0; i < n; i++) {
      if (!Number.isFinite(k7[i])) {
        stageFinite = false;
        break;
      }
      const err =
        h *
        ((71 / 57600) * k1[i] -
          (71 / 16695) * k3[i] +
          (71 / 1920) * k4[i] -
          (17253 / 339200) * k5[i] +
          (22 / 525) * k6[i] -
          (1 / 40) * k7[i]);
      const scale = atol + rtol * Math.max(Math.abs(y[i]), Math.abs(yNext[i]));
      const ratio = err / scale;
      if (!Number.isFinite(ratio)) {
        stageFinite = false;
        break;
      }
      errNorm += ratio * ratio;
    }

    if (!stageFinite) {
      h *= 0.25;
      continue;
    }

    errNorm = Math.sqrt(errNorm / Math.max(1, n));
    if (!Number.isFinite(errNorm)) {
      h *= 0.25;
      continue;
    }

    if (errNorm <= 1) {
      t += h;
      y.set(yNext);
      k1.set(k7);
      steps += 1;
    } else if (Math.abs(h) <= minStep) {
      break;
    }

    const factor =
      errNorm === 0 ? 5 : Math.min(5, Math.max(0.2, 0.9 * errNorm ** -0.2));
    h *= factor;
  }

  const converged = Math.abs(t - tEnd) <= Math.max(1e-12, Math.abs(tEnd - t0) * 1e-9);
  return { t, y, steps, converged };
}
