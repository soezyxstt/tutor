import * as React from 'react';
import katex from 'katex';
import { MathExpression } from '../content/math-expression';

export interface DiagramMathLabel {
  id: string;
  tex: string;
  /** Coordinates in CSS pixels, relative to the canvas wrapper. */
  x: number;
  y: number;
  color?: string;
  align?: 'left' | 'center' | 'right';
  verticalAlign?: 'top' | 'middle' | 'bottom';
  fontSize?: number;
  opacity?: number;
}

export interface DiagramMathLayerHandle {
  setLabels(labels: readonly DiagramMathLabel[]): void;
  clear(): void;
}

/** Keeps mathematical labels as real HTML/MathML while the canvas animates.
 * KaTeX runs only when a label's formula changes; moving a label only changes
 * its position. This avoids raster text, nested React roots, and frame state. */
export function createDiagramMathLayer(container: HTMLElement): DiagramMathLayerHandle {
  const labels = new Map<string, { element: HTMLSpanElement; tex: string }>();
  return {
    setLabels(nextLabels) {
      const seen = new Set<string>();
      for (const label of nextLabels) {
        if (!Number.isFinite(label.x) || !Number.isFinite(label.y)) continue;
        seen.add(label.id);
        let cached = labels.get(label.id);
        if (!cached) {
          const element = container.ownerDocument.createElement('span');
          element.className = 'tutor-diagram-math-label';
          element.dataset.diagramMath = label.id;
          Object.assign(element.style, {
            position: 'absolute', whiteSpace: 'nowrap', lineHeight: '1',
            pointerEvents: 'none', maxWidth: 'none',
          });
          container.appendChild(element);
          cached = { element, tex: '' };
          labels.set(label.id, cached);
        }
        const { element } = cached;
        if (cached.tex !== label.tex || !element.firstChild) {
          try {
            // Only escaped KaTeX output in untrusted mode enters this HTML sink.
            element.innerHTML = katex.renderToString(label.tex, {
              output: 'htmlAndMathml', displayMode: false,
              throwOnError: true, strict: false, trust: false,
            });
            delete element.dataset.mathError;
            const math = element.querySelector<HTMLElement>('.katex');
            if (math) Object.assign(math.style, { display: 'inline-block', overflow: 'visible', maxWidth: 'none' });
          } catch {
            element.textContent = label.tex;
            element.dataset.mathError = 'true';
          }
          cached.tex = label.tex;
        }
        element.style.left = `${label.x}px`;
        element.style.top = `${label.y}px`;
        element.style.fontSize = `${label.fontSize ?? 13}px`;
        element.style.color = label.color ?? 'var(--foreground)';
        element.style.opacity = String(label.opacity ?? 1);
        const dx = label.align === 'right' ? '-100%' : label.align === 'center' ? '-50%' : '0';
        const dy = label.verticalAlign === 'bottom' ? '-100%' : label.verticalAlign === 'middle' ? '-50%' : '0';
        element.style.transform = `translate(${dx}, ${dy})`;
      }
      for (const [id, cached] of labels) {
        if (!seen.has(id)) { cached.element.remove(); labels.delete(id); }
      }
    },
    clear() {
      for (const cached of labels.values()) cached.element.remove();
      labels.clear();
    },
  };
}

export const DiagramMathLayer = React.forwardRef<DiagramMathLayerHandle, {
  className?: string;
  ariaLabel?: string;
}>(function DiagramMathLayer({ className, ariaLabel }, ref) {
  const container = React.useRef<HTMLDivElement>(null);
  const layer = React.useRef<DiagramMathLayerHandle | null>(null);
  const getLayer = () => {
    if (!layer.current && container.current) layer.current = createDiagramMathLayer(container.current);
    return layer.current;
  };
  React.useImperativeHandle(ref, () => ({
    setLabels: labels => { getLayer()?.setLabels(labels); },
    clear: () => { layer.current?.clear(); },
  }), []);
  React.useEffect(() => () => { layer.current?.clear(); layer.current = null; }, []);
  return <div ref={container} className={className} aria-label={ariaLabel} aria-live="off"
    style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }} />;
});

export interface SvgMathLabelProps {
  latex: string;
  x: number;
  /** Vertical centre in SVG viewBox units. */
  y: number;
  anchor?: 'start' | 'middle' | 'end';
  fontSize?: number;
  color?: string;
  width?: number;
  height?: number;
  className?: string;
}

/** Math labels remain vectors and accessible MathML in an SVG diagram. */
export function SvgMathLabel({
  latex, x, y, anchor = 'start', fontSize = 13, color = 'var(--foreground)',
  width = 160, height = 40, className,
}: SvgMathLabelProps) {
  const left = x - (anchor === 'middle' ? width / 2 : anchor === 'end' ? width : 0);
  return <foreignObject x={left} y={y - height / 2} width={width} height={height}
    className={className} data-diagram-math="svg" style={{ overflow: 'hidden', pointerEvents: 'none' }}>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: anchor === 'middle' ? 'center' : anchor === 'end' ? 'flex-end' : 'flex-start', width: '100%', height: '100%', fontSize, color, whiteSpace: 'nowrap' }}>
      <MathExpression latex={latex} />
    </div>
  </foreignObject>;
}
