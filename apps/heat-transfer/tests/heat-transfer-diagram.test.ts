import assert from 'node:assert/strict';
import test from 'node:test';
import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LanguageProvider, type SimulationSpec } from '@tutor/core';
import HeatTransferDiagram from '../src/simulations/heat-transfer-diagram';
import { complementaryErrorFunction, normalizedDiffusionProfile } from '../src/simulations/diagram-models';

function render(data: NonNullable<SimulationSpec['data']>) {
  return renderToStaticMarkup(React.createElement(LanguageProvider, null,
    React.createElement(HeatTransferDiagram, {
      params: {}, playing: false, resetSignal: 0,
      spec: { id: 'diagram', type: 'heat-transfer-diagram', title: 'Diagram', params: [], playback: false, data },
    })));
}

function arrowCoordinates(markup: string) {
  return [...markup.matchAll(/<line\s[^>]*marker-end="[^"]+"[^>]*>/g)].map(([line]) =>
    Object.fromEntries(['x1', 'x2', 'y1', 'y2'].map((name) => [name, Number(line.match(new RegExp(`${name}="([^"]+)"`))?.[1])]))
  );
}

test('sphere heat-flow arrows reverse between heating and cooling and vanish at equilibrium', () => {
  const hot = arrowCoordinates(render({ model: 'lumped', Ti: 100, Tinf: 20 }));
  const cold = arrowCoordinates(render({ model: 'lumped', Ti: 20, Tinf: 100 }));
  assert.equal(hot.length, 2);
  assert.ok(hot[0].x2 < hot[0].x1 && hot[1].x2 > hot[1].x1, 'Cooling must point away from both sides of the solid.');
  assert.ok(cold[0].x2 > cold[0].x1 && cold[1].x2 < cold[1].x1, 'Heating must point toward both sides of the solid.');
  assert.equal(arrowCoordinates(render({ model: 'lumped', Ti: 20, Tinf: 20 })).length, 0);
});

test('the historical glass-sphere Biot problem uses a sphere rather than a heating block', () => {
  const markup = render({ model: 'solid3d', shape: 'sphere', Ti: 600, Tinf: 30, radius: 0.002 });
  assert.match(markup, /<circle cx="290" cy="145" r="80"/);
  assert.doesNotMatch(markup, /2L_x|2L_y|2L_z/);
  assert.match(markup, /L_c=R\/3/);
  const arrows = arrowCoordinates(markup);
  assert.ok(arrows[0].x2 < arrows[0].x1 && arrows[1].x2 > arrows[1].x1);
});

test('lumped plane-wall examples preserve their wall geometry and outward cooling flux', () => {
  const markup = render({ model: 'lumped', shape: 'wall', Ti: 100, Tinf: 20 });
  assert.match(markup, /<rect x="225" y="70" width="150" height="160"/);
  assert.doesNotMatch(markup, /<circle/);
  assert.match(markup, /L_c=V\/A_s/);
  const arrows = arrowCoordinates(markup);
  assert.ok(arrows[0].x2 < arrows[0].x1 && arrows[1].x2 > arrows[1].x1);
});

test('concentric-cylinder radiation ends at the receiving surface while wire heat exits to air', () => {
  for (const model of ['radiation-network', 'radiation-shield']) {
    const arrows = arrowCoordinates(render({ model }));
    assert.equal(arrows.length, 1);
    assert.ok(arrows[0].x1 > 270 + 52 && arrows[0].x2 <= 270 + 95);
    assert.ok(arrows[0].x2 > arrows[0].x1);
  }
  const wire = arrowCoordinates(render({ model: 'wire3d' }));
  assert.ok(wire[0].x2 > 270 + 95);
});

test('the diffusion curve meets its boundary values and its gradient steadily flattens into the solid', () => {
  // Reference values of erfc; tolerances follow the published approximation bound.
  for (const [x, expected] of [[0, 1], [0.5, 0.4795001221869535], [1, 0.15729920705028513], [2, 0.004677734981047265], [3, 0.00002209049699858544]]) {
    assert.ok(Math.abs(complementaryErrorFunction(x) - expected) < 1.5e-7);
  }
  const profile = normalizedDiffusionProfile();
  assert.equal(profile[0].fraction, 1);
  assert.ok(profile.at(-1)!.fraction < 0.00003);
  const gradients = profile.slice(1).map((point, index) => (point.fraction - profile[index].fraction) / (point.eta - profile[index].eta));
  assert.ok(gradients.every((gradient) => gradient < 0));
  assert.ok(gradients.slice(1).every((gradient, index) => gradient > gradients[index]), 'The largest concentration-gradient magnitude belongs at the surface.');
  const markup = render({ model: 'diffusion-transient' });
  const path = markup.match(/<path data-diffusion-profile="true" d="([^"]+)"/);
  assert.ok(path, 'The schematic must use the sampled erfc profile.');
  assert.match(path[1], /^M190 85 L/);
});
