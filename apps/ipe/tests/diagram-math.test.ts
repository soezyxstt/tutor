import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement, type ComponentType } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import katex from 'katex';
import type { SimulationSpec } from '@tutor/core';
import { course } from '../src/content/course';
import { SimulationContext } from '../src/simulations/context';
import { FlowVisual, PitotVisual } from '../src/simulations/flow';
import { ThermocoupleVisual, RtdVisual, BridgeVisual, CalibrationVisual, StatisticsVisual } from '../src/simulations/temperature';
import { PositionVisual, CapacitiveVisual, UltrasonicVisual, StrainVisual, DopplerVisual } from '../src/simulations/position';
import { DynamicsVisual, AccelerometerVisual, VibrometerVisual } from '../src/simulations/dynamics';
import { SystemVisual, SignalVisual } from '../src/simulations/systems';
import { FrequencyVisual, ThermistorVisual, ThermalCycleVisual, UncertaintyVisual, HysteresisVisual, FeedbackVisual, LowPassVisual } from '../src/simulations/measurement';
import { Plot } from '../src/simulations/plot-core';
import { Svg } from '../src/simulations/common';
import { SvgMath, unitLatex } from '../src/simulations/math';
import type { Locale, VisualSpec } from '../src/simulations/types';

type Props = { spec: VisualSpec; locale: Locale; dimension: string };
const renderers: Record<string, ComponentType<Props>> = {
  orifice: FlowVisual, venturi: FlowVisual, pitot: PitotVisual,
  thermocouple: ThermocoupleVisual, rtd: RtdVisual, bridge: BridgeVisual,
  calibration: CalibrationVisual, statistics: StatisticsVisual,
  encoder: PositionVisual, resolver: PositionVisual, lvdt: PositionVisual, potentiometer: PositionVisual,
  capacitive: CapacitiveVisual, ultrasonic: UltrasonicVisual, strain: StrainVisual, doppler: DopplerVisual,
  dynamics: DynamicsVisual, accelerometer: AccelerometerVisual, vibrometer: VibrometerVisual,
  system: SystemVisual, signal: SignalVisual, frequency: FrequencyVisual, thermistor: ThermistorVisual,
  'thermal-cycle': ThermalCycleVisual, uncertainty: UncertaintyVisual, hysteresis: HysteresisVisual,
  feedback: FeedbackVisual, lowpass: LowPassVisual,
};
const specs = course.modules.flatMap(module => module.items).flatMap(item => [
  ...(item.simulation ? [item.simulation] : []),
  ...(item.kind === 'problem' ? [...(item.simulations ?? []), ...item.steps.flatMap(step => step.simulation ? [step.simulation] : [])] : []),
]);
function render(spec: SimulationSpec, locale: Locale) {
  const kind = String(spec.data!.visualKind);
  const params = Object.fromEntries(spec.params.map(param => [param.key, param.defaultValue]));
  return renderToStaticMarkup(createElement(SimulationContext.Provider, { value: { spec, params, playing: false, resetSignal: 0 } },
    createElement(renderers[kind], { spec: { kind, params: spec.data as VisualSpec['params'], caption: { id: '', en: '' } }, locale, dimension: '2d' })));
}
const annotations = (html: string) => [...html.matchAll(/<annotation encoding="application\/x-tex">([\s\S]*?)<\/annotation>/g)]
  .map(match => match[1].replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&quot;', '"').replaceAll('&#x27;', "'").replaceAll('&amp;', '&'));

test('all 90 source visual placements render valid mathematical labels in both languages', context => {
  assert.equal(specs.length, 90);
  let svgLabels = 0;
  for (const locale of ['id', 'en'] as const) {
    for (const spec of specs) {
      assert.ok(renderers[String(spec.data!.visualKind)], spec.id);
      const html = render(spec, locale);
      assert.doesNotMatch(html, /katex-error|data-math-error="true"/, `${spec.id}/${locale}`);
      for (const latex of annotations(html)) assert.doesNotThrow(() => katex.renderToString(latex, { throwOnError: true, strict: false }), `${spec.id}: ${latex}`);
      const plainSvg = [...html.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/g)].map(match => match[1]).join(' ');
      assert.doesNotMatch(plainSvg, /[₀₁₂₃₄₅₆₇₈₉ₒₛᵣẋẍ]|\b(?:R|V|m|p|d)_[a-z0-9]|cos θ|sin θ/, spec.id);
      svgLabels += (html.match(/data-diagram-math="svg"/g) ?? []).length;
    }
  }
  assert.ok(svgLabels > 300, `Expected labels across all diagram families, got ${svgLabels}`);
  context.diagnostic(`${specs.length} placements × 2 languages; ${svgLabels} SVG math label instances.`);
});

test('force derivatives, circuit subscripts and resolver functions reach real MathML', () => {
  const family = (kind: string) => specs.find(spec => spec.data?.visualKind === kind)!;
  const force = render(family('dynamics'), 'id');
  assert.ok(annotations(force).some(latex => latex.includes(String.raw`\ddot{x}`)));
  assert.match(force, /<mover\b/);
  const bridge = render(family('bridge'), 'en');
  assert.ok(annotations(bridge).some(latex => /[RC]_[1-4sr]/.test(latex)));
  assert.match(bridge, /<msub>/);
  const resolver = render(family('resolver'), 'id');
  assert.ok(annotations(resolver).includes(String.raw`\cos\theta`));
  assert.ok(annotations(resolver).includes(String.raw`\sin\theta`));
});

test('plot axes use a fraction rather than an ASCII slash and engineering units remain valid', () => {
  const ratio = String.raw`M=\frac{|G(f)|}{|G(0)|}`;
  const html = renderToStaticMarkup(createElement(Plot, { series: [], locale: 'id', xLabel: 'f (Hz)', yLabel: 'M', xMath: String.raw`f\;(\mathrm{Hz})`, yMath: ratio }));
  assert.ok(annotations(html).includes(ratio));
  assert.match(html, /<mfrac>/);
  for (const [unit, latex] of Object.entries(unitLatex)) assert.doesNotThrow(() => katex.renderToString(latex, { throwOnError: true }), unit);
});

test('seismic FBD keeps absolute inertia distinct from relative spring and damping motion', () => {
  const spec = specs.find(spec => spec.data?.visualKind === 'accelerometer' && spec.data.mode !== 'bandwidth')!;
  assert.ok(spec);
  const html = render(spec, 'id');
  const labels = annotations(html);
  for (const label of ['F_s', 'F_c', '-mg', String.raw`-m\ddot{x}`]) assert.ok(labels.includes(label), label);
  assert.ok(labels.includes('z=x-y'));
  assert.ok(labels.includes(String.raw`a=\ddot y`));
  assert.ok(labels.includes(String.raw`-m\ddot x=-m(\ddot z+a)`));
  assert.ok(Math.abs(Number(html.match(/data-force-residual="([^"]+)"/)?.[1])) < 1e-9);
});

test('the requested mechanics questions show the correct symbolic FBD without changing source response models', () => {
  const sensor = render(specs.find(spec => spec.id === '2025-uts1-q3-visual')!, 'id');
  assert.match(sensor, /data-ipe-fbd="force-sensor"/);
  assert.ok(annotations(sensor).some(latex => latex.includes(String.raw`F-kq-c\dot q-m\ddot q=0`)));
  const magnitude = Number(sensor.match(/data-magnitude="([^"]+)"/)?.[1]);
  assert.ok(Math.abs(magnitude - 1 / Math.hypot(1 - 0.6 ** 2, 2 * 0.7 * 0.6)) < 1e-12);
  const piezo = render(specs.find(spec => spec.id === '2025-uas-q6-visual')!, 'en');
  assert.match(piezo, /data-ipe-fbd="piezo-proof-mass"/);
  for (const label of ['m_p', '-k_pz', String.raw`-c_p\dot z`, String.raw`-m_p\ddot x`]) assert.ok(annotations(piezo).includes(label), label);
  const beam = render(specs.find(spec => spec.id.startsWith('2025-uts2-q4') && spec.data?.visualKind === 'strain')!, 'id');
  for (const label of ['F', 'R_y', 'M_A', 'L']) assert.ok(annotations(beam).includes(label), label);
  assert.ok(annotations(beam).some(latex => latex.includes('M_A-FL=0')));
  const lowpass = render(specs.find(spec => spec.id === '2024-uas-q3-visual')!, 'en');
  const gain = Number(lowpass.match(/data-gain="([^"]+)"/)?.[1]);
  assert.ok(Math.abs(gain - 1 / Math.hypot(1 - 0.72 ** 2, 2 * 0.65 * 0.72)) < 1e-12);
  assert.doesNotMatch(lowpass, /data-ipe-fbd="piezo-proof-mass"/);
});

test('SVG math label boxes stay within their viewBox at either horizontal edge', () => {
  const html = renderToStaticMarkup(createElement(Svg, { label: 'dimension', viewBox: '0 0 340 180', children: [
    createElement(SvgMath, { key: 'left', x: 18, y: 96, children: 'D' }),
    createElement(SvgMath, { key: 'right', x: 326, y: 96, children: 'V_o' }),
  ] }));
  for (const match of html.matchAll(/<foreignObject x="([^"]+)"[^>]*width="([^"]+)"/g)) {
    assert.ok(Number(match[1]) >= 0);
    assert.ok(Number(match[1]) + Number(match[2]) <= 340.01);
  }
  assert.equal(annotations(html).length, 2);
});
