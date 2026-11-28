import test from 'node:test';
import assert from 'node:assert/strict';
import katex from 'katex';
import { absorberResponse, forcedResponse } from '../src/lib/models';
import { frequencyFeatures, frequencyGainMath, frequencyPoint, frequencySweep } from '../src/simulations/frequency-response';
import { getScene } from '../src/simulations/scenes';
import { modelWithControls } from '../src/simulations/state';

const close = (actual: number, expected: number, tolerance = 1e-9) =>
  assert.ok(Math.abs(actual - expected) <= tolerance * Math.max(1e-12, Math.abs(expected)), `${actual} != ${expected}`);

test('force, absolute base, relative sensor and unbalance gains keep their distinct phase references', () => {
  for (const ratio of [.2, .8, 1, 1.2, 3]) {
    const zeta = .1, a = 1 - ratio ** 2, b = 2 * zeta * ratio, denominator = Math.hypot(a, b);
    const force = frequencyPoint(getScene('forced'), { zeta }, ratio).main;
    close(force.gain, 1 / denominator);
    close(force.phase, Math.atan2(b, a));
    const base = frequencyPoint(getScene('base'), { zeta }, ratio).main;
    close(base.gain, Math.hypot(1, b) / denominator);
    close(base.phase, Math.atan2(b, a) - Math.atan2(b, 1));
    const sensor = frequencyPoint(getScene('measurement'), { zeta }, ratio).main;
    close(sensor.gain, ratio ** 2 / denominator);
    close(sensor.phase, Math.atan2(b, a));
    assert.ok(sensor.phase > base.phase);
    const unbalance = frequencyPoint(getScene('unbalance'), { zeta }, ratio).main;
    close(unbalance.gain, sensor.gain);
    close(unbalance.phase, sensor.phase);
  }
  assert.ok(frequencyPoint(getScene('forced'), {}, 1.2).main.phase > Math.PI / 2);
  for (const name of ['measurement', 'unbalance']) {
    const zero = frequencyPoint(getScene(name), {}, 0);
    assert.equal(zero.main.gain, 0);
    assert.ok(Number.isNaN(zero.main.phase));
  }
});

test('exact finite resonance peaks remain inside the gain axis at low damping', () => {
  const zeta = .002;
  const expected = {
    forced: Math.sqrt(1 - 2 * zeta ** 2),
    measurement: 1 / Math.sqrt(1 - 2 * zeta ** 2),
    unbalance: 1 / Math.sqrt(1 - 2 * zeta ** 2),
    base: Math.sqrt(2 / (1 + Math.sqrt(1 + 8 * zeta ** 2))),
  };
  for (const [name, peakRatio] of Object.entries(expected)) {
    const scene = getScene(name), sweep = frequencySweep(scene, { zeta, ratio: 3 });
    const peak = sweep.features.find(feature => feature.kind === 'peak')!;
    close(peak.ratio, peakRatio);
    const peakPoint = sweep.points.find(point => point.ratio === peak.ratio)!;
    assert.ok(peakPoint.main.gain > 200, name);
    assert.ok(sweep.yMax > peakPoint.main.gain, name);
    for (const offset of [-.0005, .0005]) {
      assert.ok(peakPoint.main.gain > frequencyPoint(scene, { zeta }, peakRatio + offset).main.gain, name);
    }
    assert.ok(sweep.points.every(point => !Number.isFinite(point.main.gain) || point.main.gain < sweep.yMax));
  }
  assert.equal(frequencyFeatures(getScene('forced'), { zeta: 1 }).length, 0);
  assert.equal(frequencyFeatures(getScene('unbalance'), { zeta: 1 }).length, 0);
});

test('source-specific beam, counter-rotor, pulley and phase cases retain their physical amplitudes and units', () => {
  for (const name of ['2023-uts2-q1', '2024-uas-q2', '2025-uts2-q1', '2025-uts2-q4', '2025-uas-q2']) {
    const scene = getScene(name), wn = Math.sqrt(scene.model.stiffness / scene.model.mass);
    for (const ratio of [.7, 1.2, (scene.model.omega ?? wn) / wn]) {
      const active = modelWithControls(scene, { ratio });
      const expected = forcedResponse(active.model, 0);
      const point = frequencyPoint(scene, {}, ratio);
      close(point.main.amplitude, expected.amplitude);
      close(point.main.phase, expected.phase);
      assert.doesNotThrow(() => katex.renderToString(frequencyGainMath(scene), { throwOnError: true }));
    }
  }
  const counterRotors = getScene('2024-uas-q2'), ratio = 1.4;
  const counterPoint = frequencyPoint(counterRotors, {}, ratio);
  close(counterPoint.main.gain, counterPoint.main.amplitude * counterRotors.model.mass / (2 * .05 * .3));
  assert.equal(frequencyGainMath(counterRotors), String.raw`MX/(2m_ue)`);

  const beam = getScene('2025-uts2-q1');
  beam.values.L = 2;
  const beamPoint = frequencyPoint(beam, {}, ratio), activeBeam = modelWithControls(beam, { ratio });
  close(activeBeam.model.force!, beam.values.unbalance * activeBeam.model.omega! ** 2 * beam.values.L);
  close(beamPoint.main.amplitude, forcedResponse(activeBeam.model, 0).amplitude);
  close(beamPoint.main.gain, beamPoint.main.amplitude * beam.model.mass / (beam.values.unbalance * beam.values.L));

  const sourcePeak = frequencySweep(getScene('2025-uts2-q1'), {});
  assert.ok(sourcePeak.yMax > 200);
  assert.ok(sourcePeak.points.some(point => point.main.gain > 200 && point.main.gain < sourcePeak.yMax));
});

test('relative sensor amplitude agrees with x minus y instead of the absolute base response', () => {
  const scene = getScene('measurement');
  for (const ratio of [.3, 1.2, 3]) {
    const model = modelWithControls(scene, { ratio }).model, omega = model.omega!;
    const atZero = forcedResponse(model, 0), atQuarter = forcedResponse(model, Math.PI / (2 * omega));
    const relativeAmplitude = Math.hypot(atZero.q, atQuarter.q - model.base!);
    close(frequencyPoint(scene, {}, ratio).main.amplitude, relativeAmplitude);
  }
});

test('absorber channels share F/k normalization and keep signed-phase changes at tuning', () => {
  const scene = getScene('absorber');
  const zero = frequencyPoint(scene, {}, 0);
  close(zero.main.gain, 1);
  close(zero.absorber!.gain, 1);
  const tuned = frequencyPoint(scene, {}, 1);
  assert.equal(tuned.main.gain, 0);
  assert.equal(tuned.main.amplitude, 0);
  assert.ok(Number.isNaN(tuned.main.phase));
  close(tuned.absorber!.gain, 5);
  close(tuned.absorber!.amplitude, .125);
  close(tuned.absorber!.phase, Math.PI);
  for (const [ratio, mainPhase, absorberPhase] of [[.5, 0, 0], [.9, Math.PI, Math.PI], [1.1, 0, Math.PI], [1.5, Math.PI, 0]]) {
    const point = frequencyPoint(scene, {}, ratio);
    assert.equal(point.main.phase, mainPhase);
    assert.equal(point.absorber!.phase, absorberPhase);
    const expected = absorberResponse(1, 16, .2, 3.2, .4, ratio * 4, 0);
    close(point.main.amplitude, Math.abs(expected.amplitudes[0]));
    close(point.absorber!.amplitude, Math.abs(expected.amplitudes[1]));
  }
});

test('both coupled poles produce gaps and the scale includes the absorber and selected point', () => {
  const scene = getScene('absorber'), mu = .2;
  const poles = [-1, 1].map(sign => Math.sqrt((2 + mu + sign * Math.sqrt(mu ** 2 + 4 * mu)) / 2));
  const features = frequencyFeatures(scene, {}).filter(feature => feature.kind === 'pole');
  features.forEach((feature, index) => close(feature.ratio, poles[index]));
  const sweep = frequencySweep(scene, { ratio: poles[1] + 1e-5 });
  for (const pole of features) {
    const point = sweep.points.find(value => value.ratio === pole.ratio)!;
    assert.equal(point.singular, true);
    assert.equal(point.main.gain, Infinity);
    assert.equal(point.absorber!.gain, Infinity);
    assert.ok(Number.isNaN(point.main.phase));
    assert.ok(Number.isNaN(point.absorber!.phase));
  }
  assert.ok(sweep.selected.absorber!.gain > 10000);
  for (const point of sweep.points) for (const value of [point.main, point.absorber!]) {
    assert.ok(!Number.isFinite(value.gain) || value.gain < sweep.yMax);
  }
});

test('undamped resonance has no invented finite peak or phase and stays in the frequency samples', () => {
  for (const name of ['forced', 'base', 'measurement', 'unbalance', '2024-uts2-q1']) {
    const scene = getScene(name), sweep = frequencySweep(scene, { zeta: 0, ratio: 1 });
    assert.equal(sweep.selected.singular, true);
    assert.equal(sweep.selected.main.gain, Infinity);
    assert.ok(Number.isNaN(sweep.selected.main.phase));
    assert.deepEqual(sweep.features, [{ ratio: 1, kind: 'pole' }]);
    assert.equal(sweep.points.find(point => point.ratio === 1)?.singular, true);
    assert.ok(Number.isFinite(sweep.yMax));
    assert.equal(frequencyPoint(scene, { zeta: 0 }, .9).main.phase, 0);
    assert.equal(frequencyPoint(scene, { zeta: 0 }, 1.1).main.phase, Math.PI);
  }
});
