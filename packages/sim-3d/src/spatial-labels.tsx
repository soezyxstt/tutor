import { useEffect, useMemo, type RefObject } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Vector3 } from 'three';
import type { DiagramMathLayerHandle } from '@tutor/core';

export interface SpatialLabelData {
  id: string;
  label: string;
  tex: string;
  position: [number, number, number];
}

/**
 * Project 3D attachment points into a sibling `@tutor/core` `DiagramMathLayer`.
 * R3F owns the 3D scene while the main React root owns KaTeX labels, avoiding
 * raster canvas textures, nested DOM roots, and per-frame React state updates.
 */
export function SpatialLabels({
  labels,
  layer,
  foreground,
}: {
  labels: SpatialLabelData[];
  layer: RefObject<DiagramMathLayerHandle | null>;
  foreground: string;
}) {
  const invalidate = useThree((state) => state.invalidate);
  const points = useMemo(
    () => labels.map((label) => new Vector3(...label.position)),
    [labels],
  );
  const projected = useMemo(() => new Vector3(), []);

  useEffect(() => {
    invalidate();
  }, [labels, foreground, invalidate]);

  useEffect(
    () => () => {
      layer.current?.clear();
    },
    [layer],
  );

  useFrame(({ camera, size }) => {
    layer.current?.setLabels(
      labels.flatMap((label, index) => {
        projected.copy(points[index]).project(camera);
        if (
          projected.z < -1 ||
          projected.z > 1 ||
          Math.abs(projected.x) > 1 ||
          Math.abs(projected.y) > 1
        ) {
          return [];
        }
        return [
          {
            id: label.id,
            tex: label.tex,
            x: ((projected.x + 1) * size.width) / 2,
            y: ((1 - projected.y) * size.height) / 2,
            color: foreground,
            fontSize: 13,
            align: 'center' as const,
            verticalAlign: 'middle' as const,
          },
        ];
      }),
    );
  });

  return null;
}
