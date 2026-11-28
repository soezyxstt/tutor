import { contours, type ContourMultiPolygon } from 'd3-contour';
import {
  interpolateCividis,
  interpolateInferno,
  interpolateRdBu,
  interpolateViridis,
} from 'd3-scale-chromatic';
import type { DiagramMathLabel } from '@tutor/core';

export type ContourPalette = 'inferno' | 'viridis' | 'rdbu' | 'cividis';

export interface ContourRenderOptions {
  /** Number of contour levels or explicit threshold values (default: 10). */
  thresholds?: number | number[];
  /** Color scale for filled contour bands (default: `'inferno'`). */
  palette?: ContourPalette;
  /** Minimum value for color normalization (defaults to grid min). */
  min?: number;
  /** Maximum value for color normalization (defaults to grid max). */
  max?: number;
  /** Stroke color for isoline boundaries (default: `'rgba(255,255,255,0.28)'`). */
  strokeColor?: string;
  /** Stroke width in CSS pixels (default: `0.9`). */
  strokeWidth?: number;
  /** Optional KaTeX unit appended to min/max labels (e.g. `'\\,^\\circ\\mathrm{C}'`). */
  unitTex?: string;
  /** Prefix for generated `DiagramMathLabel` ids (default: `'contour'`). */
  labelPrefix?: string;
  /** Text color for generated `DiagramMathLabel` items. */
  labelColor?: string;
}

export interface ContourFieldResult {
  bands: ContourMultiPolygon[];
  min: number;
  max: number;
}

/** Sample a perceptually uniform CSS color string from `t in [0, 1]`. */
export function sampleContourColor(palette: ContourPalette, t: number): string {
  const clamped = Math.max(0, Math.min(1, Number.isFinite(t) ? t : 0));
  switch (palette) {
    case 'viridis':
      return interpolateViridis(clamped);
    case 'rdbu':
      return interpolateRdBu(1 - clamped);
    case 'cividis':
      return interpolateCividis(clamped);
    case 'inferno':
    default:
      return interpolateInferno(clamped);
  }
}

/** Compute marching-squares contour polygons for a row-major `cols x rows` scalar field. */
export function buildContourBands(
  values: ArrayLike<number>,
  cols: number,
  rows: number,
  thresholds: number | number[] = 10,
): ContourFieldResult {
  const arr = Array.from(values);
  let min = Infinity;
  let max = -Infinity;
  for (let i = 0; i < arr.length; i++) {
    const v = arr[i];
    if (!Number.isFinite(v)) continue;
    if (v < min) min = v;
    if (v > max) max = v;
  }
  if (!Number.isFinite(min) || !Number.isFinite(max)) {
    return { bands: [], min: 0, max: 1 };
  }

  let levels: number[];
  if (Array.isArray(thresholds)) {
    levels = thresholds;
  } else {
    const count = Math.max(2, Math.round(thresholds));
    const span = max - min;
    levels =
      span <= 1e-12
        ? [min]
        : Array.from({ length: count }, (_, i) => min + (span * i) / (count - 1));
  }

  const generator = contours().size([cols, rows]).thresholds(levels);
  return { bands: generator(arr), min, max };
}

/**
 * Render filled marching-squares contour bands and crisp isolines onto a 2D
 * Canvas inside `rect = [x, y, width, height]`. Optionally appends min/max
 * KaTeX labels to `labels` (never calling `ctx.fillText` for math).
 */
export function renderContourField(
  ctx: CanvasRenderingContext2D,
  values: ArrayLike<number>,
  cols: number,
  rows: number,
  rect: readonly [number, number, number, number],
  options: ContourRenderOptions = {},
  labels?: DiagramMathLabel[],
): ContourFieldResult {
  const [x0, y0, width, height] = rect;
  const result = buildContourBands(values, cols, rows, options.thresholds ?? 10);
  const min = options.min ?? result.min;
  const max = options.max ?? result.max;
  const span = Math.max(max - min, 1e-12);
  const palette = options.palette ?? 'inferno';
  const strokeColor = options.strokeColor ?? 'rgba(255,255,255,0.28)';
  const strokeWidth = options.strokeWidth ?? 0.9;
  const sx = width / Math.max(1, cols);
  const sy = height / Math.max(1, rows);

  ctx.save();
  ctx.beginPath();
  ctx.rect(x0, y0, width, height);
  ctx.clip();

  for (const band of result.bands) {
    const t = (band.value - min) / span;
    ctx.fillStyle = sampleContourColor(palette, t);
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = strokeWidth;
    ctx.beginPath();
    for (const polygon of band.coordinates) {
      for (const ring of polygon) {
        for (let i = 0; i < ring.length; i++) {
          const px = x0 + ring[i][0] * sx;
          const py = y0 + ring[i][1] * sy;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
      }
    }
    ctx.fill();
    if (strokeWidth > 0) ctx.stroke();
  }

  ctx.restore();

  if (labels) {
    const prefix = options.labelPrefix ?? 'contour';
    const unit = options.unitTex ?? '';
    const color = options.labelColor;
    labels.push(
      {
        id: `${prefix}-min`,
        tex: `${min.toFixed(1)}${unit}`,
        x: x0 + 4,
        y: y0 + height + 12,
        align: 'left',
        verticalAlign: 'middle',
        fontSize: 12,
        color,
      },
      {
        id: `${prefix}-max`,
        tex: `${max.toFixed(1)}${unit}`,
        x: x0 + width - 4,
        y: y0 + height + 12,
        align: 'right',
        verticalAlign: 'middle',
        fontSize: 12,
        color,
      },
    );
  }

  return result;
}
