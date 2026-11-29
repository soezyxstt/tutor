import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement, type ComponentType } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import katex from 'katex';
import { LanguageProvider, type SimulationRendererProps, type SimulationSpec } from '@tutor/core';
import Schematic from '../src/simulations/thermo-schematic';
import StatePlot from '../src/simulations/thermo-state-plot';

type Data = NonNullable<SimulationSpec['data']>;
function render(component: ComponentType<SimulationRendererProps>, data: Data, locale: 'id' | 'en' = 'en') {
  const names = ['window', 'document', 'navigator', 'localStorage'] as const;
  const descriptors = new Map(names.map(name => [name, Object.getOwnPropertyDescriptor(globalThis, name)]));
  try {
    Object.defineProperty(globalThis, 'window', { configurable: true, value: { location: { search: '?lang=' + locale } } });
    Object.defineProperty(globalThis, 'document', { configurable: true, value: { cookie: '' } });
    Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { languages: [locale], language: locale } });
    Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: { getItem: () => null } });
    return renderToStaticMarkup(createElement(LanguageProvider, null, createElement(component, {
      params: {}, playing: false, resetSignal: 0,
      spec: { id: 'diagram-audit', type: 'audit', title: 'Thermodynamic diagram', params: [], playback: false, data },
    })));
  } finally {
    for (const name of names) {
      const descriptor = descriptors.get(name);
      if (descriptor) Object.defineProperty(globalThis, name, descriptor);
      else Reflect.deleteProperty(globalThis, name);
    }
  }
}
const unescape = (value: string) => value.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'");
const formulas = (markup: string) => [...markup.matchAll(/<annotation encoding="application\/x-tex">([\s\S]*?)<\/annotation>/g)].map(match => unescape(match[1]));
const arrows = (markup: string) => [...markup.matchAll(/<line\s[^>]*marker-end="[^"]+"[^>]*>/g)].map(([line]) =>
  Object.fromEntries(['x1', 'x2', 'y1', 'y2'].map(name => [name, Number(line.match(new RegExp(name + '="([^"]+)"'))?.[1])]))
);
const curvePaths = (markup: string) => [...markup.matchAll(/<path[^>]*data-state-curve="\d+"[^>]*d="([^"]*)"/g)].map(match => match[1]);

test('source schematic variants render accessible, valid math in both languages', () => {
  const kinds = ['manometer', 'piston', 'diesel', 'tank', 'two-tanks', 'heat-engine', 'heat-pump', 'heat-engines-series', 'rankine', 'refrigeration', 'brayton', 'turbojet', 'gas-turbine', 'heater', 'dehumidifier', 'mixing', 'psychrometry', 'humid-air', 'combustion', 'valve', 'nozzle', 'compressor', 'pump', 'turbine'];
  const variants: Data[] = [...kinds.map(kind => ({ kind })),
    { kind: 'rankine', reheat: 1 }, { kind: 'tank', liquidFraction: .4 }, { kind: 'tank', liquidFraction: .003006 },
    { kind: 'tank', reservoirTemperature: 600, heat: 'in' }, { kind: 'piston', work: 'in', heat: 'out' },
    { kind: 'manometer', h: .3, theta: 30, length: .6 }, { kind: 'humid-air', temperature: 30, pressure: 100, phi: .5 },
    { kind: 'combustion', heat: 'out' }, { kind: 'combustion', heat: 'none' },
    { kind: 'turbine', heat: 'out', labels: JSON.stringify({ heat: String.raw`\dot Q_{\mathrm{out}}=10\,\mathrm{kW}` }) },
  ];
  for (const locale of ['id', 'en'] as const) for (const data of variants) {
    const markup = render(Schematic, data, locale);
    assert.match(markup, /<svg[^>]*role="img"[^>]*aria-label="[^"]+"/);
    assert.doesNotMatch(markup, /data-math-error|NaN|Infinity/);
    assert.ok(formulas(markup).length > 0);
    for (const formula of formulas(markup)) assert.doesNotThrow(() => katex.renderToString(formula, { throwOnError: true, strict: 'error' }), locale + ': ' + JSON.stringify(data) + ': ' + formula);
  }
  assert.match(render(Schematic, { kind: 'gas-turbine' }, 'id'), /Ruang bakar/);
  assert.match(render(Schematic, { kind: 'gas-turbine' }, 'en'), /Combustor/);
  assert.match(render(Schematic, { kind: 'tank', context: 'Catatan sumber', contextEn: 'Source note' }, 'id'), /Catatan sumber/);
  assert.match(render(Schematic, { kind: 'tank', context: 'Catatan sumber', contextEn: 'Source note' }, 'en'), /Source note/);
});

test('heat engines, reversed cycles, and compression preserve their physical transfer directions', () => {
  const engine = arrows(render(Schematic, { kind: 'heat-engine' }));
  const pump = arrows(render(Schematic, { kind: 'heat-pump' }));
  assert.equal(engine.length, 3);
  assert.equal(pump.length, 3);
  assert.ok(engine.slice(0, 2).every(a => a.y2 > a.y1), 'Heat must flow from hot reservoir through engine toward cold reservoir.');
  assert.ok(pump.slice(0, 2).every(a => a.y2 < a.y1), 'A heat pump lifts heat toward the hot reservoir.');
  assert.ok(engine[2].x2 > engine[2].x1 && pump[2].x2 < pump[2].x1, 'Work output must reverse to work input.');
  const compression = arrows(render(Schematic, { kind: 'piston', work: 'in', heat: 'out' }));
  assert.ok(compression[0].y2 > compression[0].y1, 'Compression work moves the piston inward.');
  assert.ok(compression[1].x2 < compression[1].x1, 'Rejected heat points away from the cylinder.');
  const series = render(Schematic, { kind: 'heat-engines-series', labels: JSON.stringify({ first: '1', second: '2', middle: 'T', workA: 'W_1', workB: 'W_2' }) });
  for (const value of ['1', '2', 'T', 'W_1', 'W_2']) assert.ok(formulas(series).includes(value));
  assert.equal(arrows(series).filter(a => a.x2 > a.x1).length, 2, 'Both engines deliver separate work.');
  const adiabaticTurbine = arrows(render(Schematic, { kind: 'turbine' }));
  const lossyTurbine = render(Schematic, { kind: 'turbine', heat: 'out', labels: JSON.stringify({ heat: String.raw`\dot Q_{\mathrm{out}}=10\,\mathrm{kW}` }) });
  assert.equal(arrows(lossyTurbine).length, adiabaticTurbine.length + 1, 'Only a specified heat transfer adds a heat arrow.');
  assert.ok(arrows(lossyTurbine).some(a => a.y2 < a.y1 && a.y2 < 50), 'Heat loss points out through the upper control-volume boundary.');
  assert.ok(formulas(lossyTurbine).includes(String.raw`\dot Q_{\mathrm{out}}=10\,\mathrm{kW}`));
  const combustionHeat = arrows(render(Schematic, { kind: 'combustion', heat: 'out' }));
  const adiabaticCombustion = render(Schematic, { kind: 'combustion', heat: 'none' });
  assert.equal(combustionHeat.length, arrows(adiabaticCombustion).length + 1);
  assert.ok(formulas(adiabaticCombustion).includes('Q=0'));
});

test('reheat and open gas plants show the components and states required by their balances', () => {
  const reheat = formulas(render(Schematic, { kind: 'rankine', reheat: 1 }));
  for (const value of ['1', '2', '3', '4', '5', '6', String.raw`\text{HP turbine}`, String.raw`\text{LP turbine}`, String.raw`\text{Reheat}`, 'Q_B', 'Q_{RH}']) assert.ok(reheat.includes(value), value);
  const customStates = ['a', 'b', 'c', 'd'];
  const ordinary = formulas(render(Schematic, { kind: 'rankine', stateOrder: JSON.stringify(customStates) }));
  for (const value of customStates) assert.ok(ordinary.includes(value));
  assert.ok(!ordinary.includes(String.raw`\text{Reheat}`));
  const plant = formulas(render(Schematic, { kind: 'gas-turbine' }));
  for (const value of [String.raw`\text{Comp.}`, String.raw`\text{Combustor}`, String.raw`\text{Turbine}`, String.raw`\text{fuel}`, String.raw`\text{air}`, String.raw`\text{products}`, String.raw`W_{\mathrm{net,out}}`]) assert.ok(plant.includes(value), value);
  assert.ok(!plant.includes(String.raw`\text{Cooler}`) && !plant.includes(String.raw`\text{Nozzle}`), 'An open power plant must not acquire a cooling return loop or jet nozzle.');
  const jet = formulas(render(Schematic, { kind: 'turbojet' }));
  for (const value of ['a', '1', '2', '3', '4', '5', String.raw`\text{Diffuser}`, String.raw`\text{Nozzle}`]) assert.ok(jet.includes(value), value);
});

test('phase height represents volume fraction while humid air remains a homogeneous mixture', () => {
  const liquidHeight = (fraction: number) => {
    const markup = render(Schematic, { kind: 'tank', liquidFraction: fraction });
    assert.equal(arrows(markup).length, 0, 'An equilibrium phase diagram must not invent a heat or mass flow.');
    const layer = markup.match(/<rect[^>]*height="([^"]+)"[^>]*fill="var\(--primary\)"[^>]*fill-opacity="\.18"/);
    assert.ok(layer, 'A liquid layer is present.');
    return Number(layer[1]);
  };
  assert.ok(Math.abs(liquidHeight(.003006) / liquidHeight(.4) - .003006 / .4) < 1e-10, 'Small liquid volumes must not be enlarged for appearance.');
  const humid = render(Schematic, { kind: 'humid-air', temperature: 30, pressure: 100, phi: .5 });
  assert.equal(arrows(humid).length, 0, 'A single humid-air state is not a two-stream mixer.');
  assert.ok(formulas(humid).includes('p=p_a+p_v'));
  assert.ok(formulas(humid).some(value => value.includes(String.raw`\omega=0.622`)));
});

test('state plots retain only supplied paths and break at invalid coordinates', () => {
  const data: Data = { points: [0, 300, 0, 300, 1, 700], stateLabels: JSON.stringify(['1', '2_s', '3']), xLabel: String.raw`s\;(\mathrm{kJ/(kg\,K)})`, yLabel: String.raw`T\;(\mathrm K)` };
  const noPath = render(StatePlot, data);
  assert.deepEqual(curvePaths(noPath), [], 'End states alone do not determine the actual process path.');
  assert.equal([...noPath.matchAll(/data-state-point=/g)].length, 3);
  const invalidGap = render(StatePlot, { ...data, paths: JSON.stringify([{ points: [[0, 300], null, [1, 700]], label: 'Measured states' }]) });
  const [path] = curvePaths(invalidGap);
  assert.ok(path);
  assert.equal((path.match(/M/g) ?? []).length, 2);
  assert.equal((path.match(/L/g) ?? []).length, 0, 'The invalid gap must not become an invented connecting segment.');
  for (const locale of ['id', 'en'] as const) for (const paths of ['{}', 'null', '[null,{}]', 'invalid JSON']) {
    const markup = render(StatePlot, { ...data, paths }, locale);
    assert.doesNotMatch(markup, /data-math-error|NaN|Infinity/);
    for (const formula of formulas(markup)) assert.doesNotThrow(() => katex.renderToString(formula, { throwOnError: true, strict: 'error' }));
  }
  assert.match(render(StatePlot, { points: [], paths: 'null' }, 'id'), /Data kurva tidak tersedia/);
  assert.match(render(StatePlot, { points: [], paths: 'null' }, 'en'), /Curve data are unavailable/);
});
