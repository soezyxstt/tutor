import test from 'node:test';
import assert from 'node:assert/strict';
import { renderToStaticMarkup } from 'react-dom/server';
import { fitSimulationArrow, simulationViewport } from '../src/ai/ui-sdk/simulation-viewport';
import { SimulationLabel, simulationMathMarkdown } from '../src/ai/ui-sdk/simulation-labels';

test('physical viewports preserve direction and relative displacement at mobile and desktop sizes', () => {
  for (const [width, height] of [[260, 230], [390, 260], [1280, 650]]) {
    const viewport = simulationViewport(width, height, [-3, 8], [-2, 4])!;
    const ux = viewport.toX(1) - viewport.toX(0);
    const uy = viewport.toY(0) - viewport.toY(1);
    assert(Math.abs(ux - uy) < 1e-9);
    assert(viewport.bounds.left >= 0 && viewport.bounds.right <= width);
    assert(viewport.bounds.top >= 0 && viewport.bounds.bottom <= height);
  }
  const response = simulationViewport(360, 240, [0, 8], [0, 1.1], 'independent')!;
  assert(response.toY(0) - response.toY(1) > 100, 'a time response uses the available vertical height');
  assert.equal(simulationViewport(20, 240, [0, 8], [0, 1.1]), null);
  assert.equal(simulationViewport(360, 240, [-Number.MAX_VALUE, Number.MAX_VALUE], [0, 1]), null);
});

test('an oversized arrow keeps its slope and ends at a visible drawable tip', () => {
  const bounds = { left: 10, right: 110, top: 20, bottom: 120 };
  const arrow = fitSimulationArrow({ x: 60, y: 70 }, { x: 190, y: 5 }, bounds)!;
  assert.equal(arrow.x, 110);
  assert.equal(arrow.y, 45);
  assert.equal(arrow.angle, Math.atan2(-65, 130));
  assert.equal(arrow.clipped, true);
  assert.equal(fitSimulationArrow({ x: 60, y: 70 }, { x: 30, y: 25 }, bounds)?.clipped, false);
  assert.equal(fitSimulationArrow({ x: 60, y: 70 }, { x: 60, y: 70 }, bounds), null);
  assert.equal(fitSimulationArrow({ x: 11, y: 119 }, { x: Infinity, y: 119 }, bounds), null);
});

test('generated display labels render authored and legacy math without rewriting code or links', () => {
  const code = String.fromCharCode(96) + 'v_A' + String.fromCharCode(96);
  assert.equal(simulationMathMarkdown('Mass m_B and v_A; s^2; $a_B$; ' + code + '; https://example.com/m_B'),
    'Mass $m_{B}$ and $v_{A}$; $s^{2}$; $a_B$; ' + code + '; https://example.com/m_B');
  assert.equal(simulationMathMarkdown('[label v_A](local/v_A.svg) and data_file'), '[label v_A](local/v_A.svg) and data_file');
  const html = renderToStaticMarkup(<SimulationLabel text={'Collar v_A, mass $m_B$, and \\(a_A\\)'} />);
  assert.equal((html.match(/class="katex"/g) ?? []).length, 3);
  assert.doesNotMatch(html, /data-math-error/);
});
