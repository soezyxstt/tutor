export type Pair = [number, number];
export type Symmetric2 = [number, number, number];
export interface SingleModel { mass: number; damping: number; stiffness: number; force?: number; omega?: number; base?: number; friction?: number }
export interface Motion { q: number; v: number; a: number }

export function freeResponse(model: SingleModel, time: number, q0: number, v0 = 0): Motion {
  const { mass: m, damping: c, stiffness: k } = model;
  if (!(m > 0) || c < 0 || ![m, c, k, time, q0, v0].every(Number.isFinite)) return { q: NaN, v: NaN, a: NaN };
  const alpha = c / (2 * m), discriminant = alpha * alpha - k / m;
  let q: number, v: number;
  if (Math.abs(discriminant) < 1e-12 * Math.max(1, alpha * alpha, Math.abs(k / m))) {
    const b = v0 + alpha * q0, decay = Math.exp(-alpha * time);
    q = (q0 + b * time) * decay;
    v = (b - alpha * (q0 + b * time)) * decay;
  } else if (discriminant < 0) {
    const wd = Math.sqrt(-discriminant), b = (v0 + alpha * q0) / wd;
    const co = Math.cos(wd * time), si = Math.sin(wd * time), decay = Math.exp(-alpha * time);
    q = decay * (q0 * co + b * si);
    v = decay * ((b * wd - alpha * q0) * co - (q0 * wd + alpha * b) * si);
  } else {
    const beta = Math.sqrt(discriminant), r1 = -alpha + beta, r2 = -alpha - beta;
    const a1 = (v0 - r2 * q0) / (r1 - r2), a2 = q0 - a1;
    q = a1 * Math.exp(r1 * time) + a2 * Math.exp(r2 * time);
    v = r1 * a1 * Math.exp(r1 * time) + r2 * a2 * Math.exp(r2 * time);
  }
  return { q, v, a: -(c * v + k * q) / m };
}

export function forcedResponse(model: SingleModel, time: number): Motion & { amplitude: number; phase: number; singular: boolean; input: number } {
  const { mass: m, damping: c, stiffness: k, omega: w = 1, force: f = 0, base: y = 0 } = model;
  const a = k - m * w * w, b = c * w, denominator = a * a + b * b;
  const singular = denominator <= 1e-20 * Math.max(1, k * k);
  if (singular) return { q: NaN, v: NaN, a: NaN, amplitude: Infinity, phase: NaN, singular: true, input: f * Math.sin(w * time) };
  // Sinusoidal base forcing has sine coefficient kY and cosine coefficient cωY.
  const real = ((f + k * y) * a + c * w * y * b) / denominator;
  const imag = (c * w * y * a - (f + k * y) * b) / denominator;
  const q = real * Math.sin(w * time) + imag * Math.cos(w * time);
  const v = w * (real * Math.cos(w * time) - imag * Math.sin(w * time));
  return { q, v, a: -w * w * q, amplitude: Math.hypot(real, imag), phase: Math.atan2(-imag, real), singular: false, input: f * Math.sin(w * time) };
}

export function dryFrictionResponse(mass: number, stiffness: number, friction: number, time: number, x0: number): Motion {
  if (!(mass > 0 && stiffness > 0) || friction < 0) return { q: NaN, v: NaN, a: NaN };
  const wn = Math.sqrt(stiffness / mass), half = Math.PI / wn;
  const d = friction / stiffness;
  if (d === 0) return freeResponse({ mass, damping: 0, stiffness }, time, x0);
  let start = x0, remaining = Math.max(0, time);
  for (let turn = 0; turn < 10000; turn++) {
    if (Math.abs(stiffness * start) <= friction + 1e-12) return { q: start, v: 0, a: 0 };
    const direction = Math.sign(start), center = direction * d;
    if (remaining <= half) {
      const q = center + (start - center) * Math.cos(wn * remaining);
      const v = -(start - center) * wn * Math.sin(wn * remaining);
      return { q, v, a: -wn * wn * (q - center) };
    }
    start = 2 * center - start;
    remaining -= half;
  }
  return { q: NaN, v: NaN, a: NaN };
}

export function symmetricModes(mass: Symmetric2, stiffness: Symmetric2) {
  const [m11, m12, m22] = mass, [k11, k12, k22] = stiffness;
  const a = m11 * m22 - m12 * m12;
  const b = -(k11 * m22 + k22 * m11 - 2 * k12 * m12);
  const c = k11 * k22 - k12 * k12;
  if (!(m11 > 0 && a > 0)) throw new Error('Mass matrix must be positive definite.');
  const discriminant = Math.max(0, b * b - 4 * a * c);
  const lambdas = [(-b - Math.sqrt(discriminant)) / (2 * a), (-b + Math.sqrt(discriminant)) / (2 * a)];
  return lambdas.map((value) => {
    const lambda = Math.abs(value) < 1e-12 ? 0 : value;
    const A = k11 - lambda * m11, B = k12 - lambda * m12, D = k22 - lambda * m22;
    let vector: Pair = Math.abs(A) + Math.abs(B) >= Math.abs(D) + Math.abs(B) ? [-B, A] : [D, -B];
    const length = Math.max(Math.abs(vector[0]), Math.abs(vector[1]));
    if (length < 1e-14) vector = [1, 0]; else vector = [vector[0] / length, vector[1] / length];
    if (vector[0] < 0 || (vector[0] === 0 && vector[1] < 0)) vector = [-vector[0], -vector[1]];
    return { lambda, omega: lambda >= 0 ? Math.sqrt(lambda) : NaN, vector };
  });
}

export function modalResponse(mass: Symmetric2, stiffness: Symmetric2, modeIndex: number, time: number, amplitude: number) {
  const modes = symmetricModes(mass, stiffness), mode = modes[Math.min(1, Math.max(0, Math.round(modeIndex) - 1))];
  const q: Pair = mode.vector.map(x => amplitude * x * Math.cos(mode.omega * time)) as Pair;
  const v: Pair = mode.vector.map(x => -amplitude * x * mode.omega * Math.sin(mode.omega * time)) as Pair;
  const a: Pair = q.map(x => -mode.lambda * x) as Pair;
  return { q, v, a, mode, modes };
}

export function absorberResponse(m: number, k: number, ma: number, ka: number, force: number, omega: number, time: number) {
  const d11 = k + ka - m * omega * omega, d22 = ka - ma * omega * omega;
  const determinant = d11 * d22 - ka * ka;
  if (Math.abs(determinant) < 1e-12 * Math.max(k * ka, 1)) return { q: [NaN, NaN] as Pair, amplitudes: [Infinity, Infinity] as Pair, singular: true };
  const amplitudes: Pair = [force * d22 / determinant, force * ka / determinant];
  return { q: amplitudes.map(x => x * Math.sin(omega * time)) as Pair, amplitudes, singular: false };
}

export function transmissibility(ratio: number, zeta: number) {
  const denominator = Math.hypot(1 - ratio * ratio, 2 * zeta * ratio);
  return denominator === 0 ? Infinity : Math.hypot(1, 2 * zeta * ratio) / denominator;
}
