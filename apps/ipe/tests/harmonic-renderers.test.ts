import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement, type ComponentType } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type { SimulationSpec } from '@tutor/core';
import { course } from '../src/content/course';
import { SimulationContext } from '../src/simulations/context';
import { DynamicsVisual, AccelerometerVisual, VibrometerVisual } from '../src/simulations/dynamics';
import { FrequencyVisual, LowPassVisual } from '../src/simulations/measurement';
import { CalibrationVisual, RtdVisual } from '../src/simulations/temperature';
import { SignalVisual } from '../src/simulations/systems';
import { HarmonicPlayback } from '../src/simulations/harmonic-playback';
import type { Locale, VisualSpec } from '../src/simulations/types';

type Props = { spec: VisualSpec; locale: Locale };
const specs = course.modules.flatMap(module => module.items).flatMap(item => [
  ...(item.simulation ? [item.simulation] : []),
  ...(item.kind === 'problem' ? [...(item.simulations ?? []), ...item.steps.flatMap(step => step.simulation ? [step.simulation] : [])] : []),
]);
function source(id: string) {
  const result = specs.find(spec => spec.id === id);
  assert.ok(result, `Missing source visual ${id}`);
  return result;
}
function render(component: ComponentType<Props>, spec: SimulationSpec, overrides: Record<string, number> = {}, locale: Locale = 'en', contextState: Record<string, string> = {}) {
  const params = { ...Object.fromEntries(spec.params.map(param => [param.key, param.defaultValue])), ...overrides };
  return renderToStaticMarkup(createElement(SimulationContext.Provider, { value: { spec, params, playing: false, resetSignal: 0, contextState } },
    createElement(component, { spec: { kind: String(spec.data!.visualKind), params: spec.data as VisualSpec['params'], caption: { id: '', en: '' } }, locale })));
}
function numberAttribute(html: string, name: string) {
  const match = html.match(new RegExp(`\\b${name}="([^"]+)"`));
  assert.ok(match, `Missing ${name}`);
  return Number(match[1]);
}
function waveform(html: string) {
  const match = html.match(/<div\b[^>]*data-model="harmonic-playback"[^>]*>/);
  assert.ok(match, 'The response must include a timed input/output waveform');
  return match[0];
}
function near(actual: number, expected: number, message: string) {
  assert.ok(Number.isFinite(actual) && Math.abs(actual - expected) < 1e-10 * Math.max(1, Math.abs(expected)), `${message}: ${actual} vs ${expected}`);
}

test('force sensor waveforms retain source gain and the negative phase in both frequency quadrants', () => {
  const spec = source('2025-uts1-q3-visual');
  for (const frequency of [600, 2000]) {
    const html = render(FrequencyVisual, spec, { frequency });
    const trace = waveform(html);
    const r = frequency / 1000, real = 1 - r * r, imag = 2 * 0.7 * r;
    const denominatorSquared = real * real + imag * imag;
    near(numberAttribute(trace, 'data-gain'), 1 / Math.sqrt(denominatorSquared), 'Source normalized gain');
    near(numberAttribute(trace, 'data-phase-radians'), -Math.atan2(imag, real), 'Negative phase, in radians');
    near(numberAttribute(trace, 'data-input'), 0, 'Sine input at time zero');
    near(numberAttribute(trace, 'data-output'), -imag / denominatorSquared, 'Imaginary part of the transfer function at time zero');
    if (frequency > 1000) assert.ok(numberAttribute(trace, 'data-phase-radians') < -Math.PI / 2, 'Phase must stay in the correct quadrant above resonance');
    assert.match(html, /data-ipe-fbd="force-sensor"/, 'The symbolic source FBD remains available');
  }
});

test('first-order frequency waveforms use normalized DC gain while retaining the actual thermometer sensitivity', () => {
  const spec = source('2023-uts1-q4-step-7-visual');
  const f = Number(spec.data!.frequency), q = 2 * Math.PI * f * 7;
  const html = render(FrequencyVisual, spec);
  const trace = waveform(html);
  near(numberAttribute(trace, 'data-gain'), 1 / Math.hypot(1, q), 'Normalized magnitude');
  near(numberAttribute(trace, 'data-output'), -q / (1 + q * q), 'Lagging sine output');
  near(numberAttribute(html, 'data-absolute-gain'), 0.2 / Math.hypot(1, q), 'Actual gain in mV per degree Celsius');
  assert.match(html, /divide the output by the DC gain/);
  assert.match(html, /y=M\\sin/, 'The waveform label uses the normalized amplitude symbol M');
});

test('the 2024 second-order instrument remains the source low-pass model', () => {
  const html = render(DynamicsVisual, source('2024-uas-q3-visual'));
  const trace = waveform(html), r = 0.72;
  const real = 1 - r * r, imag = 2 * 0.65 * r;
  const expected = 1 / Math.hypot(real, imag);
  near(numberAttribute(html, 'data-gain'), expected, 'Frequency-plot gain');
  near(numberAttribute(trace, 'data-gain'), expected, 'Waveform gain');
  near(numberAttribute(trace, 'data-output'), -imag / (real * real + imag * imag), 'Source phase lag');
  assert.ok(Math.abs(expected - 0.95) < 1e-6, 'Source frequency lies at the five-percent boundary');
  assert.doesNotMatch(html, /data-ipe-fbd="piezo-proof-mass"/);
});

test('second-order plot modes have named bilingual controls and retain the selected gain outside the detail view', () => {
  const spec = source('2024-uas-q3-visual');
  for (const locale of ['id', 'en'] as const) {
    const full = render(DynamicsVisual, spec, { frequency: 20, damping: 0.1 }, locale);
    const detail = render(DynamicsVisual, spec, { frequency: 20, damping: 0.1 }, locale, { frequencyPlotView: 'tolerance' });
    assert.match(full, /data-response-view="full"/);
    assert.match(full, /data-response-cropped="false"/);
    assert.match(detail, /data-response-view="tolerance"/);
    assert.match(detail, /data-response-cropped="true"/);
    assert.match(detail, locale === 'id' ? /Titik pilihan pada 20 Hz berada di luar skala/ : /selected point at 20 Hz lies outside the plot range/);
    assert.match(detail, locale === 'id' ? /Penguatan pada frekuensi pilihan/ : /Gain at selected frequency/);
    assert.match(full, locale === 'id' ? /aria-label="Respons dinamis: Tampilkan respons penuh"/ : /aria-label="Respons dinamis: Show full response"/);
    assert.match(detail, locale === 'id' ? /aria-label="Respons dinamis: Tampilkan batas galat"/ : /aria-label="Respons dinamis: Show measurement tolerance"/);
    near(numberAttribute(full, 'data-gain'), 5, 'Full-view selected gain');
    near(numberAttribute(detail, 'data-gain'), 5, 'Detail-view selected gain');
    near(numberAttribute(waveform(detail), 'data-gain'), 5, 'Changing view must preserve harmonic motion');
    assert.ok(numberAttribute(full, 'data-response-y-max') > numberAttribute(full, 'data-peak-gain'));
  }
});

test('RC waveform uses the same finite gain and phase as the illustrative filter', () => {
  const html = render(LowPassVisual, source('2025-uts1-q5-visual'));
  const trace = waveform(html), q = 2 * Math.PI * 100 * 10000 * 1e-7;
  near(numberAttribute(trace, 'data-gain'), 2 / Math.hypot(1, q), 'Active filter magnitude');
  near(numberAttribute(trace, 'data-phase-radians'), -Math.atan(q), 'RC phase lag');
  near(numberAttribute(trace, 'data-output'), -2 * q / (1 + q * q), 'Output value at the chosen sine origin');
  assert.match(html, /Illustrative circuit/);
  assert.match(html, /Supply limits and saturation are not modelled/);
});

test('DC and undamped resonance do not produce a false finite waveform', () => {
  const spec = source('2024-uas-q3-visual');
  const dc = render(DynamicsVisual, spec, { frequency: 0 });
  near(numberAttribute(dc, 'data-gain'), 1, 'DC gain');
  assert.doesNotMatch(dc, /data-harmonic-playback/);
  const resonance = render(DynamicsVisual, spec, { frequency: 20, damping: 0 });
  assert.equal(numberAttribute(resonance, 'data-gain'), Infinity);
  assert.match(resonance, /no finite steady amplitude/);
  assert.doesNotMatch(resonance, /data-harmonic-playback/);
  assert.doesNotMatch(resonance, /<path[^>]*\bd="[^"]*(?:NaN|Infinity)/);
  const invalid = renderToStaticMarkup(createElement(SimulationContext.Provider, { value: { spec, params: {}, playing: false, resetSignal: 0 } },
    createElement(HarmonicPlayback, { frequency: Infinity, gain: 1, phaseRadians: 0, locale: 'en' })));
  assert.doesNotMatch(invalid, /data-harmonic-playback|<path[^>]*\bd="[^"]*(?:NaN|Infinity)/);
});

test('static calibration stays visible beside its timed response and both are marked as examples', () => {
  const spec = source('2025-uts2-q6-visual');
  for (const locale of ['id', 'en'] as const) {
    const html = render(CalibrationVisual, spec, {}, locale);
    assert.match(html, /data-model="calibration-example"/);
    assert.match(html, /ipe-clock/);
    assert.match(html, locale === 'id' ? /Hubungan tunak/ : /Steady-state relation/);
    assert.match(html, locale === 'id' ? /Respons|Saat ini/ : /Response|Current/);
    assert.match(html, locale === 'id' ? /bukan data ujian/ : /not exam data/);
    near(numberAttribute(html, 'data-output'), 0, 'Initial output for the illustrated 0-to-5 input step');
  }
});

test('the vibrometer keeps the physical amplitude change when frequency rises', () => {
  const spec = source('2023-uts2-q4-step-7-visual');
  for (const frequency of [10, 2000]) {
    const html = render(VibrometerVisual, spec, { frequency });
    near(numberAttribute(html, 'data-displacement-amplitude'), 9.81 / (2 * Math.PI * frequency) ** 2, 'Displacement at fixed 1g acceleration');
    near(numberAttribute(html, 'data-voltage-amplitude'), 4 * 9.81 / (2 * Math.PI * frequency), 'Velocity-proportional voltage');
    near(numberAttribute(html, 'data-voltage'), 4 * 9.81 / (2 * Math.PI * frequency), 'Positive velocity at the zero-displacement origin');
    assert.match(html, /Displacement scale stays fixed/);
  }
  const zero = render(VibrometerVisual, spec, { frequency: 0 });
  assert.match(zero, /Frequency must be positive/);
  assert.doesNotMatch(zero, /data-model="vibrometer"/);
});

test('static sensor models do not invent a timed response while the signal example has a current sample', () => {
  const piezo = render(AccelerometerVisual, source('2025-uas-q6-visual'));
  assert.doesNotMatch(piezo, /ipe-clock|data-harmonic-playback/);
  const comparison = specs.find(spec => spec.data?.visualKind === 'rtd' && spec.data.mode === 'compare');
  assert.ok(comparison);
  assert.doesNotMatch(render(RtdVisual, comparison), /ipe-clock|data-harmonic-playback/);
  const signalSpec: SimulationSpec = { id: 'test-signal', type: 'ipe-signal', title: 'Signal', params: [], data: { visualKind: 'signal', frequency: 2 } };
  const signal = render(SignalVisual, signalSpec);
  assert.match(signal, /data-model="signal"/);
  assert.match(signal, /ipe-clock/);
  near(numberAttribute(signal, 'data-output'), 0, 'Sine starts at zero');
  assert.match(signal, /amplitude is illustrative/);
});
