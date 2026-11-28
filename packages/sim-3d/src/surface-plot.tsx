import { useEffect, useMemo } from 'react';
import { BufferAttribute, BufferGeometry, DoubleSide } from 'three';
import { sampleRgbRamp, type ColorRampName } from './color-scale';

export interface SurfacePlotDataOptions {
  /** Scalar height function `z = f(x, y)` in domain coordinates. */
  fn: (x: number, y: number) => number;
  xDomain?: readonly [number, number];
  yDomain?: readonly [number, number];
  /** Grid subdivisions along each axis (default: `32`). */
  resolution?: number;
  /** Physical width/depth in 3D scene units (default: `3.6`). */
  size?: number;
  /** Vertical scale factor applied to normalized `z` (default: `1.2`). */
  heightScale?: number;
  palette?: ColorRampName;
}

export interface SurfaceGeometryData {
  positions: Float32Array;
  colors: Float32Array;
  indices: Uint32Array;
  zMin: number;
  zMax: number;
  validQuadCount: number;
}

/**
 * Pure geometry builder for `z = f(x, y)` surfaces (Y-up in Three.js:
 * `(xScene, zHeight, yScene)`). Undefined/non-finite samples leave clean holes
 * instead of fabricated zeros.
 */
export function buildSurfaceGeometryData({
  fn,
  xDomain = [-2, 2],
  yDomain = [-2, 2],
  resolution = 32,
  size = 3.6,
  heightScale = 1.2,
  palette = 'thermal',
}: SurfacePlotDataOptions): SurfaceGeometryData {
  const n = Math.max(2, Math.round(resolution));
  const stride = n + 1;
  const vertexCount = stride * stride;
  const values = new Float64Array(vertexCount);
  const valid = new Uint8Array(vertexCount);

  let zMin = Infinity;
  let zMax = -Infinity;
  for (let iy = 0; iy <= n; iy++) {
    const ty = iy / n;
    const y = yDomain[0] + (yDomain[1] - yDomain[0]) * ty;
    for (let ix = 0; ix <= n; ix++) {
      const tx = ix / n;
      const x = xDomain[0] + (xDomain[1] - xDomain[0]) * tx;
      const idx = iy * stride + ix;
      const z = fn(x, y);
      if (Number.isFinite(z)) {
        values[idx] = z;
        valid[idx] = 1;
        if (z < zMin) zMin = z;
        if (z > zMax) zMax = z;
      } else {
        values[idx] = 0;
        valid[idx] = 0;
      }
    }
  }

  if (!Number.isFinite(zMin) || !Number.isFinite(zMax)) {
    zMin = 0;
    zMax = 1;
  }
  const span = Math.max(zMax - zMin, 1e-12);
  const mid = 0.5 * (zMin + zMax);

  const positions = new Float32Array(vertexCount * 3);
  const colors = new Float32Array(vertexCount * 3);
  const rgb: [number, number, number] = [0, 0, 0];

  for (let iy = 0; iy <= n; iy++) {
    const sy = (iy / n - 0.5) * size;
    for (let ix = 0; ix <= n; ix++) {
      const sx = (ix / n - 0.5) * size;
      const idx = iy * stride + ix;
      const norm = valid[idx] ? (values[idx] - zMin) / span : 0;
      const sz = valid[idx] ? ((values[idx] - mid) / span) * heightScale : 0;
      positions[idx * 3] = sx;
      positions[idx * 3 + 1] = sz;
      positions[idx * 3 + 2] = sy;
      sampleRgbRamp(palette, norm, rgb);
      colors[idx * 3] = rgb[0];
      colors[idx * 3 + 1] = rgb[1];
      colors[idx * 3 + 2] = rgb[2];
    }
  }

  const indexList: number[] = [];
  let validQuadCount = 0;
  for (let iy = 0; iy < n; iy++) {
    for (let ix = 0; ix < n; ix++) {
      const a = iy * stride + ix;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      if (!valid[a] || !valid[b] || !valid[c] || !valid[d]) continue;
      indexList.push(a, c, b, b, c, d);
      validQuadCount += 1;
    }
  }

  return {
    positions,
    colors,
    indices: new Uint32Array(indexList),
    zMin,
    zMax,
    validQuadCount,
  };
}

export interface SurfacePlot3DProps extends SurfacePlotDataOptions {
  wireframe?: boolean;
  opacity?: number;
  name?: string;
}

/**
 * Interactive 3D mathematical surface `z = f(x, y)` with vertex colors and
 * automatic GPU buffer disposal.
 */
export function SurfacePlot3D({
  fn,
  xDomain,
  yDomain,
  resolution = 32,
  size = 3.6,
  heightScale = 1.2,
  palette = 'thermal',
  wireframe = false,
  opacity = 0.94,
  name = 'surface-plot-3d',
}: SurfacePlot3DProps) {
  const geometry = useMemo(() => {
    const data = buildSurfaceGeometryData({
      fn,
      xDomain,
      yDomain,
      resolution,
      size,
      heightScale,
      palette,
    });
    const geom = new BufferGeometry();
    geom.setAttribute('position', new BufferAttribute(data.positions, 3));
    geom.setAttribute('color', new BufferAttribute(data.colors, 3));
    geom.setIndex(new BufferAttribute(data.indices, 1));
    geom.computeVertexNormals();
    return geom;
  }, [fn, xDomain, yDomain, resolution, size, heightScale, palette]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <mesh name={name} geometry={geometry}>
      <meshStandardMaterial
        vertexColors
        side={DoubleSide}
        roughness={0.55}
        metalness={0.05}
        wireframe={wireframe}
        transparent={opacity < 1}
        opacity={opacity}
      />
    </mesh>
  );
}
