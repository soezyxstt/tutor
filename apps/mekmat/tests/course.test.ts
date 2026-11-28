import assert from 'node:assert/strict';
import test from 'node:test';
import { course } from '../src/content/course';
import { beam, mohr, shaft } from '../src/simulations/models';

test('WF2101 is a bilingual mechanics course, with stable archive and lab coverage', () => {
  assert.equal(course.analysisFormat, 'mechanics');
  assert.equal(course.semester, 'Semester 3');
  assert.equal(course.catalog?.status, 'published');
  assert.equal(course.modules.length, 10);
  const items = course.modules.flatMap(m => m.items);
  assert.equal(new Set(items.map(i => i.id)).size, items.length);
  assert.equal(new Set(items.map(i => i.slug)).size, items.length);
  assert.equal(items.filter(i => i.kind === 'material' && i.simulation).length, 10);
  assert.equal(items.filter(i => i.kind === 'practice').length, 10);
  const problems = items.filter(i => i.kind === 'problem');
  assert.equal(problems.length, 17);
  assert.equal(problems.filter(i => i.exam?.year === 2023).length, 3);
  assert.equal(problems.filter(i => i.exam?.year === 2024).length, 7);
  assert.equal(problems.filter(i => i.exam?.year === 2025).length, 7);
  assert(problems.every(i => i.exam && i.sourceDetails?.url && i.simulation && i.steps.every(s => s.formulaSources?.length)));
  const en = course.translations?.en?.modules ?? {};
  for (const module of course.modules) assert.deepEqual(Object.keys(en[module.id]?.items ?? {}), module.items.map(i => i.id));
});

test('beam equilibrium and midspan deflection agree with the analytical solution', () => {
  const s = beam(12, 2, 2);
  assert.equal(s.A + s.B, 12);
  assert.equal(s.M, 12);
  assert.equal(beam(12, 2, 0).mm, 0);
  assert.equal(beam(12, 2, 4).mm, 0);
  assert(Math.abs(s.mm - 10) < 1e-12);
});
test('Mohr stress transformations and elastic shaft scaling preserve invariants', () => {
  const s = mohr(60, -20, 30, 37);
  assert.equal(s.p1, 70);
  assert.equal(s.p2, -30);
  assert(Math.abs(Math.hypot(s.sn - s.C, s.tn) - s.R) < 1e-12);
  assert.equal(shaft(20, 250, 40, 0).tau, 0);
  assert.equal(shaft(20, 250, 40, 1).tau, 2 * shaft(20, 250, 40, .5).tau);
});
