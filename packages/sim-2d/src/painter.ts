import type { DiagramMathLabel } from '@tutor/core';
import type { EngineeringColors } from './theme';

export type { EngineeringColors };

export interface EngineeringPainterOptions {
  /** Logical canvas width in drawing units (default: 300). */
  logicalWidth?: number;
  /** Logical canvas height in drawing units (default: 190). */
  logicalHeight?: number;
  /** Prefix for generated `DiagramMathLabel` ids (default: `'sim2d'`). */
  labelPrefix?: string;
}

export interface EngineeringPainter {
  readonly sx: number;
  readonly sy: number;
  X(value: number): number;
  Y(value: number): number;
  line(x1: number, y1: number, x2: number, y2: number, color?: string, dash?: boolean): void;
  text(
    label: string,
    a: number,
    b: number,
    color?: string,
    align?: 'left' | 'center' | 'right',
  ): void;
  circle(a: number, b: number, r: number, fill?: boolean, color?: string): void;
  block(a: number, b: number, w: number, h: number, label: string): void;
  polygon(points: [number, number][]): void;
  spring(
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    label?: string,
    damper?: boolean,
  ): void;
  arrow(
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    label: string,
    inertia?: boolean,
  ): void;
  moment(
    a: number,
    b: number,
    label: string,
    inertia?: boolean,
    reverse?: boolean,
  ): void;
  support(a: number, b: number): void;
  pivot(a: number, b: number, label?: string): void;
  disk(x: number, y: number, r: number, rotation: number, label: string): void;
}

/**
 * Create a scaled Canvas 2D engineering schematic & FBD painter that records
 * all mathematical labels into `labels` for `@tutor/core`'s `DiagramMathLayer`
 * (never calling `ctx.fillText` for formulas).
 */
export function createEngineeringPainter(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  colors: EngineeringColors,
  labels: DiagramMathLabel[],
  options: EngineeringPainterOptions = {},
): EngineeringPainter {
  const logicalWidth = options.logicalWidth ?? 300;
  const logicalHeight = options.logicalHeight ?? 190;
  const prefix = options.labelPrefix ?? 'sim2d';

  const sx = Math.min(width / logicalWidth, height / logicalHeight);
  const sy = sx;
  const X = (v: number) => x + (width - logicalWidth * sx) / 2 + v * sx;
  const Y = (v: number) => y + (height - logicalHeight * sy) / 2 + v * sy;

  const line = (
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    color = colors.ink,
    dash = false,
  ) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.6;
    ctx.setLineDash(dash ? [5, 4] : []);
    ctx.beginPath();
    ctx.moveTo(X(x1), Y(y1));
    ctx.lineTo(X(x2), Y(y2));
    ctx.stroke();
    ctx.setLineDash([]);
  };

  const text = (
    label: string,
    a: number,
    b: number,
    color = colors.ink,
    align: 'left' | 'center' | 'right' = 'center',
  ) => {
    if (!label) return;
    labels.push({
      id: `${prefix}-${labels.length}`,
      tex: label,
      x: X(a),
      y: Y(b),
      color,
      align,
      fontSize: 13,
      verticalAlign: 'middle',
    });
  };

  const circle = (
    a: number,
    b: number,
    r: number,
    fill = false,
    color = colors.ink,
  ) => {
    ctx.strokeStyle = color;
    ctx.fillStyle = fill ? colors.surface : color;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(X(a), Y(b), r * sx, r * sy, 0, 0, Math.PI * 2);
    if (fill) ctx.fill();
    ctx.stroke();
  };

  const block = (a: number, b: number, w: number, h: number, label: string) => {
    ctx.fillStyle = colors.surface;
    ctx.strokeStyle = colors.ink;
    ctx.lineWidth = 1.6;
    ctx.fillRect(X(a), Y(b), w * sx, h * sy);
    ctx.strokeRect(X(a), Y(b), w * sx, h * sy);
    if (label) text(label, a + w / 2, b + h / 2);
  };

  const polygon = (points: [number, number][]) => {
    ctx.fillStyle = colors.surface;
    ctx.strokeStyle = colors.ink;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    points.forEach(([a, b], i) => (i ? ctx.lineTo(X(a), Y(b)) : ctx.moveTo(X(a), Y(b))));
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  };

  const spring = (
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    label = '',
    damper = false,
  ) => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len <= 1e-9) return;
    const nx = -dy / len;
    const ny = dx / len;
    let px = x1;
    let py = y1;
    for (let i = 1; i <= 12; i++) {
      const t = i / 12;
      const amp = i < 3 || i > 10 ? 0 : damper ? (i % 4 < 2 ? 5 : -5) : i % 2 ? 5 : -5;
      const qx = x1 + dx * t + nx * amp;
      const qy = y1 + dy * t + ny * amp;
      line(px, py, qx, qy, colors.muted);
      px = qx;
      py = qy;
    }
    if (label) {
      text(label, (x1 + x2) / 2 + nx * 12, (y1 + y2) / 2 + ny * 12, colors.muted);
    }
  };

  const arrow = (
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    label: string,
    inertia = false,
  ) => {
    const color = inertia ? colors.inertia : colors.accent;
    line(x1, y1, x2, y2, color, inertia);
    const angle = Math.atan2((y2 - y1) * sy, (x2 - x1) * sx);
    const ex = X(x2);
    const ey = Y(y2);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(ex, ey);
    ctx.lineTo(ex - 6 * Math.cos(angle - 0.5), ey - 6 * Math.sin(angle - 0.5));
    ctx.lineTo(ex - 6 * Math.cos(angle + 0.5), ey - 6 * Math.sin(angle + 0.5));
    ctx.closePath();
    ctx.fill();
    if (label) text(label, (x1 + x2) / 2, (y1 + y2) / 2 - 11, color);
  };

  const moment = (
    a: number,
    b: number,
    label: string,
    inertia = false,
    reverse = false,
  ) => {
    const color = inertia ? colors.inertia : colors.accent;
    const backward = inertia ? !reverse : reverse;
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    ctx.setLineDash(inertia ? [4, 3] : []);
    ctx.beginPath();
    const start = backward ? -0.4 : Math.PI + 0.4;
    const end = backward ? -Math.PI + 0.4 : 2 * Math.PI - 0.4;
    ctx.ellipse(X(a), Y(b), 22 * sx, 22 * sy, 0, start, end, backward);
    ctx.stroke();
    ctx.setLineDash([]);
    const ex = a + 22 * Math.cos(end);
    const ey = b + 22 * Math.sin(end);
    const sign = backward ? -1 : 1;
    arrow(ex + sign * 5 * Math.sin(end), ey - sign * 5 * Math.cos(end), ex, ey, '', inertia);
    text(label, a, b + 35, color);
  };

  const support = (a: number, b: number) => {
    line(a - 15, b, a + 15, b, colors.muted);
    for (let z = -12; z < 15; z += 6) {
      line(a + z, b, a + z - 4, b + 6, colors.muted);
    }
  };

  const pivot = (a: number, b: number, label = 'O') => {
    circle(a, b, 4, true);
    line(a - 10, b + 14, a, b + 4, colors.muted);
    line(a, b + 4, a + 10, b + 14, colors.muted);
    support(a, b + 14);
    if (label) text(label, a - 12, b - 12);
  };

  const disk = (
    cx: number,
    cy: number,
    r: number,
    rotation: number,
    label: string,
  ) => {
    circle(cx, cy, r, true);
    line(cx, cy, cx + r * Math.sin(rotation), cy - r * Math.cos(rotation), colors.accent);
    circle(cx, cy, 2);
    text(label, cx, cy + r + 14);
  };

  return {
    sx,
    sy,
    X,
    Y,
    line,
    text,
    circle,
    block,
    polygon,
    spring,
    arrow,
    moment,
    support,
    pivot,
    disk,
  };
}
