import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type { DiagramMathLabel } from '@tutor/core';
import { createEngineeringPainter } from '../src/painter';
import { buildContourBands, renderContourField, sampleContourColor } from '../src/contour';
import { EngineeringPlot } from '../src/echarts-plot';
import type { EngineeringColors } from '../src/theme';

const colors: EngineeringColors = {
  ink: '#111',
  muted: '#555',
  line: '#ccc',
  surface: '#fff',
  accent: '#064',
  inertia: '#777',
};

function recorder() {
  const segments: number[][] = [];
  const rects: number[][] = [];
  let start = [0, 0];
  const ctx = {
    beginPath() {},
    closePath() {},
    stroke() {},
    fill() {},
    setLineDash() {},
    moveTo(x: number, y: number) {
      start = [x, y];
    },
    lineTo(x: number, y: number) {
      segments.push([...start, x, y]);
      start = [x, y];
    },
    ellipse() {},
    fillRect(x: number, y: number, w: number, h: number) {
      rects.push([x, y, w, h]);
    },
    strokeRect() {},
    fillText() {
      assert.fail('Mathematical labels must be routed to DiagramMathLayer, not fillText.');
    },
  } as unknown as CanvasRenderingContext2D;
  return { ctx, segments, rects };
}

test('createEngineeringPainter scales coordinates and records KaTeX labels without fillText', () => {
  const { ctx, segments, rects } = recorder();
  const labels: DiagramMathLabel[] = [];
  const p = createEngineeringPainter(ctx, 0, 0, 600, 380, colors, labels, {
    labelPrefix: 'test',
  });

  assert.equal(p.sx, 2);
  assert.equal(p.sy, 2);
  p.block(100, 50, 40, 30, String.raw`m_1`);
  p.spring(20, 65, 100, 65, String.raw`k_1`);
  p.arrow(140, 65, 190, 65, String.raw`F(t)`);
  p.moment(120, 120, String.raw`I_O\ddot{\theta}`, true);

  assert.equal(rects.length, 1);
  assert.ok(segments.length > 10);
  assert.deepEqual(
    labels.map((l) => l.tex),
    [String.raw`m_1`, String.raw`k_1`, String.raw`F(t)`, String.raw`I_O\ddot{\theta}`],
  );
  assert.ok(labels.every((l) => l.id.startsWith('test-')));
});

test('renderContourField builds marching-squares bands and records KaTeX labels without fillText', () => {
  const cols = 8;
  const rows = 8;
  const grid = new Float64Array(cols * rows);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      grid[r * cols + c] = 20 + (80 * c) / (cols - 1);
    }
  }
  const result = buildContourBands(grid, cols, rows, 5);
  assert.equal(result.min, 20);
  assert.equal(result.max, 100);
  assert.equal(result.bands.length, 5);
  assert.ok(sampleContourColor('inferno', 0.5).length > 0);

  let paths = 0;
  const ctx = {
    save() {},
    restore() {},
    rect() {},
    clip() {},
    beginPath() {
      paths += 1;
    },
    moveTo() {},
    lineTo() {},
    closePath() {},
    fill() {},
    stroke() {},
    fillText() {
      assert.fail('Contour labels must use DiagramMathLayer, not fillText.');
    },
  } as unknown as CanvasRenderingContext2D;

  const labels: DiagramMathLabel[] = [];
  renderContourField(
    ctx,
    grid,
    cols,
    rows,
    [0, 0, 200, 160],
    { thresholds: 5, palette: 'viridis', unitTex: String.raw`\,^\circ\mathrm{C}` },
    labels,
  );
  assert.ok(paths >= 5);
  assert.equal(labels.length, 2);
  assert.equal(labels[0].tex, String.raw`20.0\,^\circ\mathrm{C}`);
  assert.equal(labels[1].tex, String.raw`100.0\,^\circ\mathrm{C}`);
});

test('EngineeringPlot applies default absolute axis-label positioning when label classes are omitted', () => {
  const html = renderToStaticMarkup(
    createElement(EngineeringPlot, {
      series: [],
      xLabel: 'Time (s)',
      yLabel: 'Displacement (m)',
      locale: 'en',
    }),
  );
  assert.ok(html.includes('Time (s)'));
  assert.ok(html.includes('Displacement (m)'));
  assert.ok(
    html.includes('position:absolute') && html.includes('top:0') && html.includes('bottom:1px'),
    'Default axis labels must be absolutely positioned inside the plot height box',
  );
});
