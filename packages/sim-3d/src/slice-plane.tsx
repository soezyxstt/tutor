import { useEffect, useMemo } from 'react';
import { BufferAttribute, BufferGeometry, DoubleSide } from 'three';
import { sampleRgbRamp, type ColorRampName } from './color-scale';

export type SliceAxis = 'x' | 'y' | 'z';

export interface SlicePlaneDataOptions {
  axis: SliceAxis;
  /** Coordinate along `axis` in scene units. */
  position: number;
  /** Extent of the slice plane along its two tangent axes (default: `3.6`). */
  size?: number;
  /** Grid subdivisions per axis (default: `24`). */
  resolution?: number;
  /** Evaluate scalar field `(x, y, z) => scalar` in scene coordinates. */
  evaluate: (x: number, y: number, z: number) => number;
  min?: number;
  max?: number;
  palette?: ColorRampName;
}

export interface SlicePlaneGeometryData {
  positions: Float32Array;
  colors: Float32Array;
  indices: Uint32Array;
  min: number;
  max: number;
}

/** Pure vertex-colored cross-section geometry builder for `SlicePlane`. */
export function buildSlicePlaneData({
  axis,
  position,
  size = 3.6,
  resolution = 24,
  evaluate,
  min,
  max,
  palette = 'thermal',
}: SlicePlaneDataOptions): SlicePlaneGeometryData {
  const n = Math.max(2, Math.round(resolution));
  const stride = n + 1;
  const count = stride * stride;
  const positions = new Float32Array(count * 3);
  const values = new Float64Array(count);

  let dataMin = Infinity;
  let dataMax = -Infinity;

  for (let j = 0; j <= n; j++) {
    const v = (j / n - 0.5) * size;
    for (let i = 0; i <= n; i++) {
      const u = (i / n - 0.5) * size;
      const idx = j * stride + i;
      // Canonical orthogonal basis:
      // axis === 'x' -> (position, v, u)
      // axis === 'y' -> (u, position, v)
      // axis === 'z' -> (u, v, position)
      const gx = axis === 'x' ? position : u;
      const gy = axis === 'y' ? position : v;
      const gz = axis === 'z' ? position : axis === 'x' ? u : v;

      positions[idx * 3] = gx;
      positions[idx * 3 + 1] = gy;
      positions[idx * 3 + 2] = gz;

      const val = evaluate(gx, gy, gz);
      values[idx] = Number.isFinite(val) ? val : 0;
      if (Number.isFinite(val)) {
        if (val < dataMin) dataMin = val;
        if (val > dataMax) dataMax = val;
      }
    }
  }

  const lo = min ?? (Number.isFinite(dataMin) ? dataMin : 0);
  const hi = max ?? (Number.isFinite(dataMax) ? dataMax : 1);
  const span = Math.max(hi - lo, 1e-12);

  const colors = new Float32Array(count * 3);
  const rgb: [number, number, number] = [0, 0, 0];
  for (let i = 0; i < count; i++) {
    sampleRgbRamp(palette, (values[i] - lo) / span, rgb);
    colors[i * 3] = rgb[0];
    colors[i * 3 + 1] = rgb[1];
    colors[i * 3 + 2] = rgb[2];
  }

  const indices = new Uint32Array(n * n * 6);
  let ptr = 0;
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      const a = j * stride + i;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      indices[ptr++] = a;
      indices[ptr++] = c;
      indices[ptr++] = b;
      indices[ptr++] = b;
      indices[ptr++] = c;
      indices[ptr++] = d;
    }
  }

  return { positions, colors, indices, min: lo, max: hi };
}

export interface SlicePlaneProps extends SlicePlaneDataOptions {
  opacity?: number;
  name?: string;
}

/**
 * Interactive cross-section plane for inspecting 3D scalar fields (temperature,
 * pressure, von Mises stress) inside `SpatialViewport`.
 */
export function SlicePlane({
  axis,
  position,
  size = 3.6,
  resolution = 24,
  evaluate,
  min,
  max,
  palette = 'thermal',
  opacity = 0.82,
  name = 'slice-plane',
}: SlicePlaneProps) {
  const geometry = useMemo(() => {
    const data = buildSlicePlaneData({
      axis,
      position,
      size,
      resolution,
      evaluate,
      min,
      max,
      palette,
    });
    const geom = new BufferGeometry();
    geom.setAttribute('position', new BufferAttribute(data.positions, 3));
    geom.setAttribute('color', new BufferAttribute(data.colors, 3));
    geom.setIndex(new BufferAttribute(data.indices, 1));
    geom.computeVertexNormals();
    return geom;
  }, [axis, position, size, resolution, evaluate, min, max, palette]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <mesh name={name} geometry={geometry}>
      <meshBasicMaterial
        vertexColors
        side={DoubleSide}
        transparent={opacity < 1}
        opacity={opacity}
      />
    </mesh>
  );
}
