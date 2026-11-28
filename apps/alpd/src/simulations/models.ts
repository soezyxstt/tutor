import type { SimulationSpec } from '@tutor/core';

export type Vector = readonly [number, number];
export type Matrix = readonly [number, number, number, number];

export function transform(matrix: Matrix, [x, y]: Vector): Vector {
  return [matrix[0] * x + matrix[1] * y, matrix[2] * x + matrix[3] * y];
}

export function determinant(matrix: Matrix) {
  return matrix[0] * matrix[3] - matrix[1] * matrix[2];
}

export function quadraticValue(angle: number, rotation: number, lambda: number) {
  const relative = (angle - rotation) * Math.PI / 180;
  return 3 * Math.cos(relative) ** 2 + lambda * Math.sin(relative) ** 2;
}

export function homogeneousState(time: number, epsilon = 0): Vector {
  const slow = Math.exp(time);
  const fast = epsilon * Math.exp(5 * time);
  return [-slow + fast, slow + fast];
}

export function describeAlpdVisual(spec: SimulationSpec, params: Readonly<Record<string, number>>) {
  const model = spec.data?.model;
  if (model === 'matrix') {
    const matrix: Matrix = [params.a ?? 1, params.b ?? 1, params.c ?? 0, params.d ?? 1];
    return { model, matrix, determinant: determinant(matrix), imageE1: transform(matrix, [1, 0]), imageE2: transform(matrix, [0, 1]), area: Math.abs(determinant(matrix)) };
  }
  if (model === 'quadratic') {
    return { model, eigenvalues: [3, params.lambda ?? 1], angleDegrees: params.angle ?? 60, rotationDegrees: params.rotation ?? 30, value: quadraticValue(params.angle ?? 60, params.rotation ?? 30, params.lambda ?? 1) };
  }
  if (model === 'ode') {
    return { model, matrix: [3, 2, 2, 3], homogeneousOnly: true, time: params.time ?? 0, initial: homogeneousState(0, params.epsilon ?? 0), state: homogeneousState(params.time ?? 0, params.epsilon ?? 0) };
  }
  return { model: 'laplace-source', intervals: 'x(t)=5+t for 0<=t<5; x(t)=0 for t>5. The value at t=5 does not change its Laplace transform.' };
}
