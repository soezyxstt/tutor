import assert from 'node:assert/strict';
import test from 'node:test';
import katex from 'katex';
import { BRICK_EXAM_INPUTS, WIRE_EXAM_INPUTS, advanceBrickTime, insulatedWire, planeWallSpectrum, prepareBrick, sphereGeneration } from '../src/simulations/spatial-models';
import { createThermalField } from '../src/simulations/spatial-field';
import { course } from '../src/content/course';
import { historicalProblems } from '../src/content/historical';
import { resolveCourseLocale } from '../../../packages/core/src/i18n/course-localization';

function close(actual: number, expected: number, absoluteTolerance = 1e-7) {
  assert.ok(Math.abs(actual - expected) <= absoluteTolerance, actual + ' differs from ' + expected);
}

test('the spherical field satisfies its surface boundary, Fourier law, and total energy balance', () => {
  const radius = 0.05, generation = 100000, conductivity = 10, surface = 20;
  close(sphereGeneration(radius, generation, conductivity, surface, 0).maximum, 24.1666666666667);
  close(sphereGeneration(radius, generation, conductivity, surface, radius).temperature, surface);
  close(sphereGeneration(radius, generation, conductivity, surface, 0).flux, 0);
  for (const r of [0.005, 0.025, 0.045]) {
    const epsilon = 1e-6;
    const gradient = (sphereGeneration(radius, generation, conductivity, surface, r + epsilon).temperature
      - sphereGeneration(radius, generation, conductivity, surface, r - epsilon).temperature) / (2 * epsilon);
    close(-conductivity * gradient, sphereGeneration(radius, generation, conductivity, surface, r).flux, 1e-6);
  }
  const boundary = sphereGeneration(radius, generation, conductivity, surface, radius);
  close(boundary.flux * 4 * Math.PI * radius ** 2, boundary.totalHeat);
  close(sphereGeneration(radius, 0, conductivity, surface, 0).temperature, surface);
  close(sphereGeneration(radius, 0, conductivity, surface, radius).totalHeat, 0);
});

test('the insulated wire preserves source temperatures, fixed power, and the critical-radius minimum', () => {
  const original = insulatedWire(WIRE_EXAM_INPUTS);
  close(original.outerTemperature, 54.11438531695384);
  close(original.interfaceTemperature, 59.4631271388363);
  close(original.criticalRadius, 0.00625);
  for (const r of [0.001, 0.0014, 0.002]) {
    const state = insulatedWire(WIRE_EXAM_INPUTS, r);
    close(state.flux * 2 * Math.PI * r * WIRE_EXAM_INPUTS.length, 80);
  }
  const doubled = insulatedWire({ ...WIRE_EXAM_INPUTS, thickness: 0.002 });
  close(doubled.interfaceTemperature, 54.55381209169189);
  assert.ok(doubled.interfaceTemperature < original.interfaceTemperature);
  const critical = insulatedWire({ ...WIRE_EXAM_INPUTS, thickness: 0.00525 });
  for (const offset of [-0.0005, 0.0005]) {
    assert.ok(insulatedWire({ ...WIRE_EXAM_INPUTS, thickness: 0.00525 + offset }).interfaceTemperature > critical.interfaceTemperature);
  }
  const field = createThermalField('wire', { thickness: 1 });
  assert.equal(field.sample(0, 0).temperature([0, 0, 0]), undefined, 'Do not invent a wire interior temperature without conductivity');
  close(field.sample(0, 0).values[0], original.interfaceTemperature);
  close(field.sample(0, 100).values[0], original.outerTemperature);
});

test('brick eigenvalues obey the convective boundary and match the converged exam solution', () => {
  const expectedRoots = [0.934068, 1.092219, 1.276447];
  BRICK_EXAM_INPUTS.halfLengths.forEach((length, axis) => {
    const spectrum = planeWallSpectrum(length, 1.9, 80);
    close(spectrum.roots[0], expectedRoots[axis], 1e-6);
    for (const root of spectrum.roots.slice(0, 5)) close(root * Math.tan(root), spectrum.biot, 1e-10);
  });
  const solver = prepareBrick(BRICK_EXAM_INPUTS);
  const state = solver.at(1800);
  close(state.center, 956.57, 0.01);
  close(state.corner, 1177.54, 0.01);
  close(state.fourier[2], 0.12610619469026546, 1e-12);
  assert.ok(state.corner > state.center);
  const longerSeries = prepareBrick(BRICK_EXAM_INPUTS, 160).at(1800);
  close(state.center, longerSeries.center, 1e-10);
  close(state.corner, longerSeries.corner, 1e-10);
});

test('brick temperature meets initial, symmetry, surface convection, and long-time limits', () => {
  const solver = prepareBrick(BRICK_EXAM_INPUTS);
  for (const point of [[0, 0, 0], [0.03, 0.05, 0.1], [-0.02, 0.01, 0.08]] as [number, number, number][]) {
    close(solver.at(0).temperature(point), 30);
    close(solver.at(200000).temperature(point), 1200);
    for (const time of [1, 60, 300, 1800, 3600]) {
      const state = solver.at(time);
      const temperature = state.temperature(point);
      assert.ok(temperature >= 29.99 && temperature <= 1200.01, 'Temperature must remain between initial solid and fluid temperatures');
      close(temperature, state.temperature(point.map(value => -value) as [number, number, number]));
    }
  }
  const state = solver.at(1800);
  for (let axis = 0; axis < 3; axis += 1) {
    const surface: [number, number, number] = [0, 0, 0];
    surface[axis] = BRICK_EXAM_INPUTS.halfLengths[axis];
    const inside = [...surface] as [number, number, number];
    inside[axis] -= 1e-7;
    const outwardFlux = -1.9 * (state.temperature(surface) - state.temperature(inside)) / 1e-7;
    const convectionFlux = 80 * (state.temperature(surface) - 1200);
    close(outwardFlux, convectionFlux, 0.1);
  }
});

test('field, chart, readouts, and probe share one temperature solution without changing values when cut away', () => {
  for (const kind of ['sphere', 'wire', 'brick'] as const) {
    const field = createThermalField(kind, {});
    for (const probe of [0, 25, 50, 75, 100]) {
      const frame = field.sample(1800, probe);
      close(frame.values[0], frame.temperature(frame.probePoint)!);
      close(frame.profile[Math.round(probe / 100 * 80)], frame.values[0]);
      for (const temperature of frame.profile) assert.ok(temperature >= field.temperatureRange[0] && temperature <= field.temperatureRange[1]);
    }
    for (const latex of [field.coordinateTex, ...field.valueTex]) assert.ok(katex.renderToString(latex, { throwOnError: true }).includes('katex'));
  }
  close(advanceBrickTime(1790, 1), 1850);
  close(advanceBrickTime(3590, 1), 3600);
  close(advanceBrickTime(500, 0), 500);
});

test('six source-linked 3D placements preserve exam content and translation-invariant physical data', () => {
  const lessons = course.modules.flatMap(module => module.items);
  const spatial = lessons.filter(item => item.simulation?.type === 'heat-transfer-spatial');
  assert.equal(spatial.length, 6);
  assert.ok(lessons.find(item => item.id === 'ht-m03-material')?.simulation?.type === 'heat-transfer-lab', 'Keep the existing wall lab');
  for (const id of ['ht-2025-e1-q1', 'ht-2024-e1-q1', 'ht-2025-e2-q1']) {
    const original = historicalProblems.find(item => item.id === id)!;
    const enhanced = lessons.find(item => item.id === id)!;
    assert.equal(enhanced.kind, 'problem');
    if (enhanced.kind !== 'problem') continue;
    assert.equal(enhanced.statement, original.statement);
    // The course also attaches table lookups. Keep the complete original
    // analysis invariant while allowing that separately validated metadata.
    assert.deepEqual(enhanced.steps.map(({ referenceTables: _references, ...step }) => step), original.steps);
    assert.equal(enhanced.finalAnswer, original.finalAnswer);
  }
  const english = resolveCourseLocale(course, 'en').course.modules.flatMap(module => module.items);
  for (const item of spatial) {
    const translated = english.find(candidate => candidate.id === item.id)!;
    assert.deepEqual(translated.simulation?.data, item.simulation?.data);
    assert.deepEqual(translated.simulation?.params.map(({ label, ...physics }) => physics), item.simulation?.params.map(({ label, ...physics }) => physics));
    assert.notEqual(translated.simulation?.title, item.simulation?.title);
  }
});
