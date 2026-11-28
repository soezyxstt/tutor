import { BufferAttribute, BufferGeometry, SphereGeometry } from 'three';
import type { Point3 } from './spatial-models';

type Surface = (u: number, v: number) => Point3;

function patches(surfaces: Surface[], uSegments = 24, vSegments = 32) {
  const positions: number[] = [];
  for (const surface of surfaces) {
    for (let u = 0; u < uSegments; u += 1) {
      for (let v = 0; v < vSegments; v += 1) {
        const a = surface(u / uSegments, v / vSegments);
        const b = surface((u + 1) / uSegments, v / vSegments);
        const c = surface((u + 1) / uSegments, (v + 1) / vSegments);
        const d = surface(u / uSegments, (v + 1) / vSegments);
        positions.push(...a, ...b, ...c, ...a, ...c, ...d);
      }
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(positions), 3));
  geometry.setAttribute('color', new BufferAttribute(new Float32Array(positions.length), 3));
  geometry.computeVertexNormals();
  return geometry;
}

export function sphereSurfaces(radius: number, cutaway: boolean) {
  const outer = new SphereGeometry(radius, 64, 40, cutaway ? Math.PI : 0, cutaway ? 1.5 * Math.PI : 2 * Math.PI);
  outer.setAttribute('color', new BufferAttribute(new Float32Array(outer.getAttribute('position').count * 3), 3));
  if (!cutaway) return [outer];
  const faces = patches([
    (u, v) => [radius * u * Math.sin(v * Math.PI), radius * u * Math.cos(v * Math.PI), 0],
    (u, v) => [0, radius * u * Math.cos(v * Math.PI), radius * u * Math.sin(v * Math.PI)],
  ], 32, 48);
  return [outer, faces];
}

export function annulusSurface(inner: number, outer: number, height: number, cutaway: boolean) {
  const start = cutaway ? Math.PI / 2 : 0;
  const span = cutaway ? 1.5 * Math.PI : 2 * Math.PI;
  const angle = (v: number) => start + span * v;
  const radius = (u: number) => inner + (outer - inner) * u;
  const surfaces: Surface[] = [
    (u, v) => [outer * Math.cos(angle(v)), (u - 0.5) * height, outer * Math.sin(angle(v))],
    (u, v) => [radius(u) * Math.cos(angle(v)), -height / 2, radius(u) * Math.sin(angle(v))],
    (u, v) => [radius(u) * Math.cos(angle(v)), height / 2, radius(u) * Math.sin(angle(v))],
  ];
  if (inner > 0) surfaces.push((u, v) => [inner * Math.cos(angle(v)), (u - 0.5) * height, inner * Math.sin(angle(v))]);
  if (cutaway) {
    for (const theta of [start, start + span]) {
      surfaces.push((u, v) => [radius(u) * Math.cos(theta), (v - 0.5) * height, radius(u) * Math.sin(theta)]);
    }
  }
  return patches(surfaces, 24, 48);
}

export function brickSurface([x, y, z]: Point3, cutaway: boolean) {
  const mix = (from: number, to: number, fraction: number) => from + (to - from) * fraction;
  const surfaces: Surface[] = [
    (u, v) => [-x, mix(-y, y, u), mix(-z, z, v)],
    (u, v) => [mix(-x, x, u), mix(-y, y, v), -z],
    (u, v) => [x, mix(-y, y, u), mix(-z, cutaway ? 0 : z, v)],
    (u, v) => [mix(-x, cutaway ? 0 : x, u), mix(-y, y, v), z],
  ];
  for (const side of [-y, y]) {
    surfaces.push((u, v) => [mix(-x, cutaway ? 0 : x, u), side, mix(-z, z, v)]);
    if (cutaway) surfaces.push((u, v) => [mix(0, x, u), side, mix(-z, 0, v)]);
  }
  if (cutaway) {
    surfaces.push((u, v) => [0, mix(-y, y, u), mix(0, z, v)]);
    surfaces.push((u, v) => [mix(0, x, u), mix(-y, y, v), 0]);
  }
  return patches(surfaces, 24, 32);
}
