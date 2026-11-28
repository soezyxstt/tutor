import { useEffect, useMemo, useRef } from 'react';
import { useThree } from '@react-three/fiber';
import type { InstancedMesh } from 'three';
import { mat4, quat, vec3 } from '@tutor/sim-numeric/math';

export interface VectorFieldSample {
  origin: readonly [number, number, number];
  vector: readonly [number, number, number];
}

export interface VectorFieldMatrixOptions {
  /** Scale multiplier applied to vector length (default: `0.35`). */
  lengthScale?: number;
  /** Maximum arrow length in scene units (default: `0.65`). */
  maxLength?: number;
  /** Minimum magnitude below which an arrow is hidden (default: `1e-5`). */
  minMagnitude?: number;
  /** Arrow shaft thickness multiplier (default: `0.06`). */
  thickness?: number;
}

const UP: [number, number, number] = [0, 1, 0];
const TMP_DIR = vec3.create();
const TMP_QUAT = quat.create();
const TMP_SCALE = vec3.create();
const TMP_POS = vec3.create();
const TMP_MAT = mat4.create();

/**
 * Write column-major 4x4 instance matrices for a 3D vector field directly into
 * `outMatrices` (`Float32Array` of length `samples.length * 16`) using
 * `@tutor/sim-numeric/math` with zero per-sample object allocations.
 */
export function writeVectorFieldMatrices(
  samples: readonly VectorFieldSample[],
  outMatrices: Float32Array,
  options: VectorFieldMatrixOptions = {},
): number {
  const lengthScale = options.lengthScale ?? 0.35;
  const maxLength = options.maxLength ?? 0.65;
  const minMagnitude = options.minMagnitude ?? 1e-5;
  const thickness = options.thickness ?? 0.06;

  let activeCount = 0;
  for (let i = 0; i < samples.length; i++) {
    const { origin, vector } = samples[i];
    const mag = Math.hypot(vector[0], vector[1], vector[2]);
    const offset = i * 16;

    if (!Number.isFinite(mag) || mag < minMagnitude) {
      outMatrices.fill(0, offset, offset + 16);
      continue;
    }

    const invMag = 1 / mag;
    TMP_DIR[0] = vector[0] * invMag;
    TMP_DIR[1] = vector[1] * invMag;
    TMP_DIR[2] = vector[2] * invMag;

    quat.rotationTo(TMP_QUAT, UP, TMP_DIR);

    const len = Math.min(maxLength, mag * lengthScale);
    TMP_POS[0] = origin[0] + TMP_DIR[0] * (len * 0.5);
    TMP_POS[1] = origin[1] + TMP_DIR[1] * (len * 0.5);
    TMP_POS[2] = origin[2] + TMP_DIR[2] * (len * 0.5);

    TMP_SCALE[0] = thickness;
    TMP_SCALE[1] = len;
    TMP_SCALE[2] = thickness;

    mat4.fromRotationTranslationScale(TMP_MAT, TMP_QUAT, TMP_POS, TMP_SCALE);
    outMatrices.set(TMP_MAT, offset);
    activeCount += 1;
  }

  return activeCount;
}

export interface VectorField3DProps extends VectorFieldMatrixOptions {
  samples: readonly VectorFieldSample[];
  color?: string;
  name?: string;
}

/**
 * High-performance 3D vector field renderer backed by a single Three.js
 * `InstancedMesh` whose `instanceMatrix` buffer is populated via
 * `@tutor/sim-numeric/math` without per-vector allocations.
 */
export function VectorField3D({
  samples,
  lengthScale,
  maxLength,
  minMagnitude,
  thickness,
  color = '#1d4ed8',
  name = 'vector-field-3d',
}: VectorField3DProps) {
  const meshRef = useRef<InstancedMesh>(null);
  const invalidate = useThree((state) => state.invalidate);
  const count = Math.max(1, samples.length);
  const buffer = useMemo(() => new Float32Array(count * 16), [count]);

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    writeVectorFieldMatrices(samples, buffer, {
      lengthScale,
      maxLength,
      minMagnitude,
      thickness,
    });
    mesh.instanceMatrix.array.set(buffer.subarray(0, mesh.instanceMatrix.array.length));
    mesh.instanceMatrix.needsUpdate = true;
    invalidate();
  }, [samples, buffer, lengthScale, maxLength, minMagnitude, thickness, invalidate]);

  if (samples.length === 0) return null;

  return (
    <instancedMesh ref={meshRef} name={name} args={[undefined, undefined, samples.length]}>
      <coneGeometry args={[0.85, 1, 8]} />
      <meshStandardMaterial color={color} roughness={0.4} metalness={0.1} />
    </instancedMesh>
  );
}
