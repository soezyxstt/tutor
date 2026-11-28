import { useEffect, useRef, useState } from 'react';
import { SvgMathLabel, useLanguage, type SimulationRendererProps } from '@tutor/core';

type XY = [number, number];
type Curve = { points: Array<XY | null>; label?: string; dashed?: boolean };
type Rect = { x: number; y: number; w: number; h: number };
const parse = (value: unknown): unknown => {
  try { return JSON.parse(String(value)); } catch { return undefined; }
};
const isPoint = (value: unknown): value is XY => Array.isArray(value)
  && value.length === 2 && value.every(v => typeof v === 'number' && Number.isFinite(v));
const overlap = (a: Rect, b: Rect) => Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x))
  * Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

/** Source coordinates only: absent paths stay absent, and invalid points never bridge a gap. */
export default function ThermoStatePlot({ spec }: SimulationRendererProps) {
  const { t } = useLanguage();
  const data = spec?.data ?? {};
  const root = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(620);
  useEffect(() => {
    if (!root.current) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  const flat = Array.isArray(data.points) ? data.points : [];
  const stateLabels = parse(data.stateLabels);
  const labels = Array.isArray(stateLabels) ? stateLabels : [];
  const points: Array<{ point: XY; label: string }> = [];
  for (let i = 0; i + 1 < Math.min(flat.length, 2000); i += 2) {
    const pair = [flat[i], flat[i + 1]];
    if (isPoint(pair)) points.push({ point: pair, label: typeof labels[i / 2] === 'string' ? labels[i / 2] : String(i / 2 + 1) });
  }
  const decoded = parse(data.paths);
  const paths: Curve[] = !Array.isArray(decoded) ? [] : decoded.slice(0, 50).flatMap((value: unknown) => {
    if (!value || typeof value !== 'object' || !('points' in value) || !Array.isArray(value.points)) return [];
    return [{
      points: value.points.slice(0, 5000).map((p: unknown) => isPoint(p) ? p : null),
      label: 'label' in value && typeof value.label === 'string' ? value.label : undefined,
      dashed: 'dashed' in value && value.dashed === true,
    }];
  });
  const all = [...points.map(p => p.point), ...paths.flatMap(p => p.points.filter(isPoint))];
  if (!all.length) return <p className="text-sm text-muted-foreground">{t('Data kurva tidak tersedia. Gunakan koordinat pada analisis.', 'Curve data are unavailable. Use the coordinates in the analysis.')}</p>;

  const extent = all.reduce((acc, p) => ({ minX: Math.min(acc.minX, p[0]), maxX: Math.max(acc.maxX, p[0]), minY: Math.min(acc.minY, p[1]), maxY: Math.max(acc.maxY, p[1]) }), { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity });
  const { minX, maxX, minY, maxY } = extent;
  const dx = maxX - minX || Math.max(Math.abs(maxX) * 0.1, 1);
  const dy = maxY - minY || Math.max(Math.abs(maxY) * 0.1, 1);
  const xmin = minX >= 0 ? Math.max(0, minX - dx * 0.10) : minX - dx * 0.10;
  const xmax = maxX + dx * 0.15;
  const ymin = minY >= 0 ? Math.max(0, minY - dy * 0.10) : minY - dy * 0.10;
  const ymax = maxY + dy * 0.15;
  const compact = width < 460;
  const bottom = compact ? 390 : 310, left = 110, right = 575, top = 65;
  const X = (value: number) => left + (value - xmin) / (xmax - xmin) * (right - left);
  const Y = (value: number) => bottom - (value - ymin) / (ymax - ymin) * (bottom - top);
  const font = Math.min(28, Math.max(15, 13 * 620 / Math.max(width, 280)));
  const label = (latex: string, x: number, y: number, w = 170, height = 60) => <SvgMathLabel latex={latex} x={x} y={y} anchor="middle" width={w} height={height} fontSize={font} />;
  const colors = ['var(--primary)', 'var(--foreground)', 'var(--muted-foreground)'];
  const styleFor = (i: number, dashed = false) => ({
    stroke: colors[i % colors.length],
    strokeDasharray: dashed ? '8 6' : i >= colors.length ? '3 4' : undefined,
  });
  const format = (n: number) => {
    if (n === 0) return '0';
    if (Math.abs(n) < 0.001 || Math.abs(n) >= 100000) {
      const [mantissa, exponent] = n.toExponential(1).split('e');
      return Number(mantissa) + '\\times10^{' + Number(exponent) + '}';
    }
    return String(Number(n.toPrecision(Math.abs(n) >= 1000 ? 4 : 3)));
  };
  const positions = points.map(p => ({ x: X(p.point[0]), y: Y(p.point[1]) }));
  const occupied: Rect[] = [];
  const placements = points.map((p, index) => {
    const at = positions[index];
    const w = Math.max(50, Math.min(130, p.label.replace(/\\[a-zA-Z]+/g, 'x').length * font * .65 + 14));
    const h = font * 1.65;
    const offsets = [[30, -30], [30, 30], [-30, -30], [-30, 30], [0, -48], [0, 48], [60, 0], [-60, 0], [65, -50], [-65, 50]];
    const candidates = offsets.map(([ox, oy], i) => {
      const x = clamp(at.x + ox, left + w / 2 + 4, right - w / 2 - 3);
      const y = clamp(at.y + oy, top + h / 2 + 3, bottom - h / 2 - 3);
      const rect = { x: x - w / 2, y: y - h / 2, w, h };
      const collisions = occupied.reduce((sum, r) => sum + overlap(rect, r), 0);
      const coveredPoints = positions.reduce((sum, point) => sum + overlap(rect, { x: point.x - 8, y: point.y - 8, w: 16, h: 16 }), 0);
      return { x, y, w, h, rect, cost: collisions * 10 + coveredPoints * 5 + i + Math.hypot(x - at.x, y - at.y) * .02 };
    }).sort((a, b) => a.cost - b.cost);
    const chosen = candidates[0];
    occupied.push(chosen.rect);
    return chosen;
  });
  const curvePath = (curve: Curve) => {
    let penDown = false;
    return curve.points.map(point => {
      if (!point) { penDown = false; return ''; }
      const segment = (penDown ? 'L' : 'M') + X(point[0]) + ' ' + Y(point[1]);
      penDown = true;
      return segment;
    }).join(' ');
  };

  return <div ref={root} className="space-y-2">
    <svg viewBox={'0 0 620 ' + (bottom + 105)} className="mx-auto block w-full max-w-3xl" role="img" aria-label={spec?.title ?? t('Diagram keadaan', 'State plot')}>
      <path d={'M' + left + ' ' + top + 'V' + bottom + 'H' + right} fill="none" stroke="var(--muted-foreground)" strokeWidth="1.5" />
      {[0, .5, 1].map(a => {
        const x = xmin + (xmax - xmin) * a, y = ymin + (ymax - ymin) * a;
        return <g key={a}>
          <path d={'M' + X(x) + ' ' + bottom + 'v6M' + (left - 6) + ' ' + Y(y) + 'h6'} stroke="var(--muted-foreground)" />
          {a > 0 && <path d={'M' + left + ' ' + Y(y) + 'H' + right} stroke="var(--border)" strokeDasharray="3 6" />}
          {label(format(x), X(x), bottom + 34, 120)}
          {label(format(y), 51, Y(y), 100)}
        </g>;
      })}
      {paths.map((path, i) => <path key={i} data-state-curve={i} d={curvePath(path)} fill="none" {...styleFor(i, path.dashed)} strokeWidth={i === 0 ? 2.8 : 2} strokeLinecap="round" strokeLinejoin="round" />)}
      {points.map((point, i) => {
        const at = positions[i], placement = placements[i];
        return <g key={i}>
          <line x1={at.x} y1={at.y} x2={placement.x} y2={placement.y} stroke="var(--muted-foreground)" strokeWidth="1" strokeOpacity=".7" />
          <circle data-state-point={i} cx={at.x} cy={at.y} r="4.5" fill="var(--primary)" stroke="var(--background)" strokeWidth="1.5" />
          <rect x={placement.rect.x} y={placement.rect.y} width={placement.w} height={placement.h} rx="4" fill="var(--background)" fillOpacity=".9" />
          {label(point.label, placement.x, placement.y, placement.w, placement.h)}
        </g>;
      })}
      {label(typeof data.xLabel === 'string' ? data.xLabel : 'x', 340, bottom + 82, 500, 68)}
      {label(typeof data.yLabel === 'string' ? data.yLabel : 'y', 330, 25, 500, 62)}
    </svg>
    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
      {paths.map((path, i) => path.label && <span key={i} className="inline-flex items-center gap-1.5">
        <svg aria-hidden="true" className="h-2 w-7 shrink-0" viewBox="0 0 28 8"><line x1="0" y1="4" x2="28" y2="4" strokeWidth="2" {...styleFor(i, path.dashed)} /></svg>
        <span>{path.label}</span>
      </span>)}
    </div>
  </div>;
}
