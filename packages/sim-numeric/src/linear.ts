/**
 * Solve an N x N tridiagonal linear system `A x = rhs` in O(N) time using the
 * Thomas algorithm. Useful for 1D implicit / Crank-Nicolson heat conduction
 * (FDM) and cubic splines.
 *
 * - `lower[i]` is `A[i, i-1]` for `i = 1..n-1` (`lower[0]` is ignored)
 * - `diag[i]` is `A[i, i]` for `i = 0..n-1`
 * - `upper[i]` is `A[i, i+1]` for `i = 0..n-2` (`upper[n-1]` is ignored)
 */
export function solveTridiagonal(
  lower: ArrayLike<number>,
  diag: ArrayLike<number>,
  upper: ArrayLike<number>,
  rhs: ArrayLike<number>,
  out: Float64Array = new Float64Array(diag.length),
): Float64Array {
  const n = diag.length;
  if (n === 0) return out;
  if (n === 1) {
    if (Math.abs(diag[0]) <= 1e-15) {
      throw new Error('Singular 1x1 tridiagonal system.');
    }
    out[0] = rhs[0] / diag[0];
    return out;
  }

  const cPrime = new Float64Array(n);
  const dPrime = new Float64Array(n);

  const b0 = diag[0];
  if (Math.abs(b0) <= 1e-15) {
    throw new Error('Zero pivot at row 0 in tridiagonal system.');
  }
  cPrime[0] = upper[0] / b0;
  dPrime[0] = rhs[0] / b0;

  for (let i = 1; i < n; i++) {
    const denom = diag[i] - lower[i] * cPrime[i - 1];
    if (Math.abs(denom) <= 1e-15) {
      throw new Error(`Singular pivot at row ${i} in tridiagonal system.`);
    }
    cPrime[i] = i < n - 1 ? upper[i] / denom : 0;
    dPrime[i] = (rhs[i] - lower[i] * dPrime[i - 1]) / denom;
  }

  out[n - 1] = dPrime[n - 1];
  for (let i = n - 2; i >= 0; i--) {
    out[i] = dPrime[i] - cPrime[i] * out[i + 1];
  }
  return out;
}

/**
 * Solve a dense N x N linear system `A x = b` using Gaussian elimination with
 * partial pivoting. `matrix` is row-major of length `n * n` and is not mutated.
 * Useful for small-to-medium FEM stiffness assemblies `[K]{u} = {F}`.
 */
export function solveDenseLU(
  matrix: ArrayLike<number>,
  rhs: ArrayLike<number>,
  n: number,
  out: Float64Array = new Float64Array(n),
): Float64Array {
  if (n === 0) return out;
  const a = Float64Array.from(matrix);
  const b = Float64Array.from(rhs);

  for (let col = 0; col < n; col++) {
    let pivotRow = col;
    let maxAbs = Math.abs(a[col * n + col]);
    for (let row = col + 1; row < n; row++) {
      const value = Math.abs(a[row * n + col]);
      if (value > maxAbs) {
        maxAbs = value;
        pivotRow = row;
      }
    }
    if (maxAbs <= 1e-14) {
      throw new Error(`Singular or nearly singular matrix at column ${col}.`);
    }

    if (pivotRow !== col) {
      for (let k = col; k < n; k++) {
        const tmp = a[col * n + k];
        a[col * n + k] = a[pivotRow * n + k];
        a[pivotRow * n + k] = tmp;
      }
      const tmpB = b[col];
      b[col] = b[pivotRow];
      b[pivotRow] = tmpB;
    }

    const pivot = a[col * n + col];
    for (let row = col + 1; row < n; row++) {
      const factor = a[row * n + col] / pivot;
      if (factor === 0) continue;
      a[row * n + col] = 0;
      for (let k = col + 1; k < n; k++) {
        a[row * n + k] -= factor * a[col * n + k];
      }
      b[row] -= factor * b[col];
    }
  }

  for (let row = n - 1; row >= 0; row--) {
    let sum = b[row];
    for (let k = row + 1; k < n; k++) {
      sum -= a[row * n + k] * out[k];
    }
    out[row] = sum / a[row * n + row];
  }
  return out;
}
