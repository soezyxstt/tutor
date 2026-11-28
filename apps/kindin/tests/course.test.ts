import assert from 'node:assert/strict';
import test from 'node:test';
import katex from 'katex';
import { resolveCourseLocale } from '../../../packages/core/src/i18n/course-localization';
import { course } from '../src/content/course';
import { crankRadius, connectingRod, sliderCrank } from '../src/simulations/crank-model';

test('complete MS2105 source-paper inventory, stable lesson IDs and English overlay', () => {
  const id = course.modules.flatMap(m => m.items);
  const { course: en, missingItemIds } = resolveCourseLocale(course, 'en');
  const translated = en.modules.flatMap(m => m.items);
  assert.equal(id.length, 47);
  assert.equal(new Set(id.map(p => p.slug)).size, id.length);
  assert.deepEqual(missingItemIds, []);
  assert.deepEqual(translated.map(p => p.id), id.map(p => p.id));
  const tally: Record<string, number> = {};
  for (const item of id) {
    if (item.kind !== 'problem') continue;
    assert.ok(item.exam, item.id);
    const key = item.exam.year + ':' + item.exam.term;
    tally[key] = (tally[key] ?? 0) + 1;
    assert.ok(item.sourceDetails?.pages.length, item.id);
    assert.ok(item.theoryOnly || item.simulation || item.simulations?.length || item.steps.some(s => s.simulation), item.id + ' lacks a visual');
    assert.ok(item.steps.length >= 1 && item.steps.some(s => s.formulaSources?.length), item.id + ' lacks formula provenance');
  }
  assert.deepEqual(tally, { '2024:UTS 1': 4, '2025:UTS 1': 4, '2024:UTS 2': 4, '2025:UTS 2': 4, '2024:UAS': 12, '2023:UTS 1 · MS2111': 1, '2023:Adaptasi UTS 2 · MS2111': 1 });
});

test('course formulas and bilingual lesson math parse in KaTeX', () => {
  let count = 0;
  function check(value: unknown, key = ''): void {
    if (typeof value === 'string') {
      if (key === 'latex') {
        katex.renderToString(value, { throwOnError: true });
        count++;
      } else {
        for (const match of value.matchAll(/\$\$([\s\S]*?)\$\$|\$((?:\\.|[^$\n])+)\$/g)) {
          katex.renderToString(match[1] ?? match[2], { displayMode: match[1] !== undefined, throwOnError: true });
          count++;
        }
      }
    } else if (Array.isArray(value)) {
      value.forEach(entry => check(entry, key));
    } else if (value && typeof value === 'object') {
      for (const [k, entry] of Object.entries(value)) if (k !== 'sourceDetails' && k !== 'translations') check(entry, k);
    }
  }
  check(course.modules);
  check(resolveCourseLocale(course, 'en').course.modules);
  assert.ok(count > 500);
});

test('slider-crank satisfies locked rod length and matches derivatives under constant angular speed', () => {
  const w = 2, dt = 1e-4;
  for (let n=0; n<60; n++) {
    const a = (2*Math.PI/60)*n;
    const p = sliderCrank(a, w), past = sliderCrank(a-w*dt, w), future = sliderCrank(a+w*dt, w);
    assert.ok(Math.abs(Math.hypot(p.x-p.bx, p.by)-connectingRod)<1e-12);
    assert.ok(p.x>p.bx && Math.abs(Math.hypot(p.bx,p.by)-crankRadius)<1e-12);
    assert.ok(Math.abs((future.x-past.x)/(2*dt)-p.v)<1e-7);
    assert.ok(Math.abs((future.x-2*p.x+past.x)/dt**2-p.a)<1e-6);
  }
});
