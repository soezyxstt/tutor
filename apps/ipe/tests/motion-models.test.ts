import test from 'node:test';
import assert from 'node:assert/strict';
import { flowAreaIntegral, flowParticles, flowPointAtVolume, flowProfile, harmonicState, rotorAngle, strokePosition, ultrasonicPulse } from '../src/simulations/motion-models';
import { hasPlayback, makeSimulation } from '../src/simulations/spec';
import { course } from '../src/content/course';
import { resolveCourseLocale } from '../../../packages/core/src/i18n/course-localization';
import { module as m1 } from '../src/content/m1-systems';
import { module as m2 } from '../src/content/m2-calibration';
import { module as m3 } from '../src/content/m3-statistics';
import { module as m4 } from '../src/content/m4-dynamics';
import { module as m5 } from '../src/content/m5-signal';
import { module as m6 } from '../src/content/m6-flow';
import { module as m7 } from '../src/content/m7-temperature';
import { module as m8 } from '../src/content/m8-position';
import type { CourseModule } from '@tutor/core';

const specsOf = (modules: CourseModule[]) => modules.flatMap(module => module.items).flatMap(item => [
  ...(item.simulation ? [item.simulation] : []),
  ...(item.kind === 'problem' ? [...(item.simulations ?? []), ...item.steps.flatMap(step => step.simulation ? [step.simulation] : [])] : []),
]);

test('flow markers conserve volume and accelerate at the throat, including a contracted jet', () => {
  for (const venturi of [false, true]) {
    const nodes = flowProfile(.5, .4, venturi), volume = flowAreaIntegral(nodes), D = .2, v1 = 2;
    for (const fraction of [.1, .4, .7, .9]) {
      const q = fraction * volume, point = flowPointAtVolume(nodes, q), dt = 1e-7;
      const next = flowPointAtVolume(nodes, q + v1 * dt / (4 * D));
      const velocity = (next.x - point.x) * 4 * D / dt;
      assert.ok(Math.abs(velocity * point.radius ** 2 / v1 - 1) < .002, `Q=A v at ${fraction}, venturi=${venturi}`);
    }
    assert.deepEqual(flowParticles(nodes, D, 0, 0), flowParticles(nodes, D, 0, 30), 'Zero discharge must freeze every particle');
    assert.deepEqual(flowParticles(nodes, D, v1, .2), flowParticles(nodes, D, 2 * v1, .1), 'Doubling discharge must double travel rate, not normalize it away');
    for (const time of [0, .1, 1, 100]) for (const point of flowParticles(nodes, D, v1, time)) {
      assert.ok(point.x >= 0 && point.x <= 1 && point.radius > 0 && point.radius <= 1);
    }
  }
});

test('rotor and linear test inputs preserve the source initial position and physical rates', () => {
  assert.equal(rotorAngle(45, 30, 0), 45);
  assert.equal(rotorAngle(45, 30, 2), 105);
  assert.equal(rotorAngle(350, 30, 1), 20);
  assert.equal(rotorAngle(15, 0, 50), 15);
  for (const initial of [-10, -3, 0, 4, 10]) {
    assert.ok(Math.abs(strokePosition(initial, 10, .25, 0) - initial) < 1e-12);
    for (let i = 0; i <= 100; i++) assert.ok(Math.abs(strokePosition(initial, 10, .25, i / 10)) <= 10);
  }
  assert.ok(Math.abs(strokePosition(0, 10, .25, 1) - 10) < 1e-12);
  assert.ok(Math.abs(strokePosition(0, 10, .5, .5) - 10) < 1e-12);
});

test('ultrasonic pulse takes half the measured round-trip time to reach the surface', () => {
  assert.deepEqual(ultrasonicPulse(.1, 0), { depthFraction: 0, returning: false });
  assert.deepEqual(ultrasonicPulse(.1, .025), { depthFraction: .5, returning: false });
  assert.deepEqual(ultrasonicPulse(.1, .05), { depthFraction: 1, returning: true });
  assert.ok(Math.abs(ultrasonicPulse(.1, .075).depthFraction - .5) < 1e-12);
  assert.equal(ultrasonicPulse(.1, .075).returning, true);
  assert.deepEqual(ultrasonicPulse(.1, .1), { depthFraction: 0, returning: true });
  assert.deepEqual(ultrasonicPulse(0, 0), { depthFraction: 0, returning: false });
});

test('harmonic output follows the same physical frequency, gain and signed phase as the transfer function', () => {
  const state = harmonicState(2, .5, -Math.PI / 2, .125);
  assert.equal(state.input, 1);
  assert.ok(Math.abs(state.output) < 1e-15);
  assert.deepEqual(harmonicState(0, 2, 0, 20), { input: 1, output: 2 });
});

test('playback capability distinguishes static models and every animated IPE spec starts paused with a seek control', context => {
  const specs = specsOf(course.modules);
  assert.equal(specs.length, 90);
  let dynamic = 0, stationary = 0;
  for (const spec of specs) {
    assert.equal(spec.defaultPlaying, false, spec.id);
    if (spec.playback) { dynamic++; assert.ok(spec.params.some(param => param.key === 'time'), spec.id); }
    else { stationary++; assert.ok(!spec.params.some(param => param.key === 'time'), spec.id); }
  }
  assert.ok(dynamic > 30 && stationary > 15);
  context.diagnostic(`${dynamic} animated placements; ${stationary} static placements; all 90 start paused.`);
  for (const kind of ['strain', 'capacitive', 'potentiometer', 'doppler', 'thermocouple', 'bridge', 'statistics', 'uncertainty', 'hysteresis']) {
    assert.equal(hasPlayback({ kind, caption: { id: '', en: '' } }), false, kind);
  }
  for (const locale of ['id', 'en'] as const) {
    const spec = makeSimulation({ kind: 'resolver', params: { theta: 40 }, caption: { id: '', en: '' } }, 'resolver-test', locale);
    assert.equal(spec.params.find(param => param.key === 'angle')?.defaultValue, 40);
    assert.ok(spec.params.find(param => param.key === 'angle')?.label.includes('θ₀'));
    assert.ok(spec.params.some(param => param.key === 'angularSpeed'));
  }
});

test('actual course assembly retains every source number and translates new controls without changing playback or IDs', () => {
  const originals = specsOf([m1, m2, m3, m4, m5, m6, m7, m8]);
  const actual = new Map(specsOf(course.modules).map(spec => [spec.id, spec]));
  const localized = resolveCourseLocale(course, 'en');
  assert.deepEqual(localized.missingItemIds, [], 'The live English course must cover the new playback labels too');
  const english = new Map(specsOf(localized.course.modules).map(spec => [spec.id, spec]));
  for (const source of originals) {
    const next = actual.get(source.id)!, en = english.get(source.id)!;
    assert.ok(next && en, source.id);
    assert.deepEqual(next.data, source.data, `${source.id}: fixed source data`);
    assert.equal(next.type, source.type);
    assert.equal(next.caption, source.caption);
    for (const before of source.params) {
      const after = next.params.find(param => param.key === before.key)!;
      assert.ok(after, `${source.id}/${before.key}`);
      const { label: _before, ...sourceNumber } = before;
      const { label: _after, ...actualNumber } = after;
      assert.deepEqual(actualNumber, sourceNumber, `${source.id}/${before.key}: source control bounds and defaults`);
    }
    assert.equal(en.playback, next.playback);
    assert.equal(en.defaultPlaying, false);
    assert.deepEqual(en.data, next.data);
    assert.deepEqual(en.params.map(({ label: _, ...param }) => param), next.params.map(({ label: _, ...param }) => param));
    for (const param of en.params) {
      if (param.key === 'time') assert.equal(param.label, 'Time position');
      if (param.key === 'angularSpeed') assert.equal(param.label, 'Example rotation speed Ω');
      if (param.key === 'driveFrequency') assert.equal(param.label, 'Example motion frequency');
    }
  }
});
