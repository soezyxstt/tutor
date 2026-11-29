import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import katex from 'katex';
import type { ProblemItem, ReferenceTableUse } from '@tutor/core';
import { course } from '../src/content/course';
import { historicalProblems } from '../src/content/historical';
import { up12MockExams } from '../src/content/mock-up12';
import { up3MockExams } from '../src/content/mock-up3';
import { up4MockExams } from '../src/content/mock-up4';
import { up4ChoiceExam } from '../src/content/mock-up4-choice';
import { MathMarkdown } from '../../../packages/core/src/content/math-markdown';
import { resolveCourseLocale } from '../../../packages/core/src/i18n/course-localization';
import { mockExamSignature } from '../../../packages/core/src/mock/mock-attempt';
// @ts-expect-error The validator is a repository JavaScript tool.
import { checkReferenceTables } from '../../../scripts/validate-reference-tables.mjs';

const tables = course.referenceTables!;
const byId = new Map(tables.map(table => [table.id, table]));
const lessons = course.modules.flatMap(module => module.items);
const problem = (id: string) => lessons.find(item => item.id === id) as ProblemItem;
const row = (id: string, rowId: string) => byId.get(id)!.rows.find(candidate => candidate.id === rowId)!.values;
const stepUse = (itemId: string, stepId: string, tableId: string) =>
  problem(itemId).steps.find(step => step.id === stepId)!.referenceTables!.find(use => use.tableId === tableId)!;
const close = (actual: number, expected: number, tol = 1e-8) =>
  assert.ok(Math.abs(actual - expected) <= tol * Math.max(1, Math.abs(expected)), actual + ' differs from ' + expected);

test('Heat tables have verified source scopes, physical PDF locators and bounded excerpt labels', () => {
  assert.equal(tables.length, 43);
  assert.deepEqual(checkReferenceTables(course), []);
  const scopes: Array<[string, number, number[]]> = [
    ['ht-air-atmospheric', 35, [1021]],
    ['ht-engine-oil', 17, [1026]],
    ['ht-water-saturated', 29, [1029]],
    ['ht-plane-wall-transient', 36, [327]],
    ['ht-annulus-nu', 6, [580]],
    ['ht-rohsenow', 8, [688]],
    ['ht-erf', 54, [1041]],
    ['ht-blackbody-fraction', 61, [812, 813]],
    ['ht-metals-300k', 6, [1009, 1010]],
  ];
  for (const [id, count, pages] of scopes) {
    const table = byId.get(id)!;
    assert.equal(table.rows.length, count, id);
    assert.equal(table.provenance, 'source-excerpt');
    assert.ok(table.sources.some(source => JSON.stringify(source.pages) === JSON.stringify(pages)), id);
  }
  assert.equal(row('ht-water-saturated', 't273-15')['beta-liquid'], '−68.05');
  assert.equal(row('ht-water-saturated', 't420').temperature, '420');
  assert.equal(byId.get('ht-metals-300k')!.presentation, 'inline');
  assert.equal(byId.get('ht-annulus-nu')!.presentation, 'inline');
  assert.equal(byId.get('ht-physical-constants')!.presentation, 'inline');
  assert.equal(byId.get('ht-water-saturated')!.presentation, 'sheet');
});

test('the water interpolation marks both exact source rows and applies all three unit scales', () => {
  const use = stepUse('ht-2025-e2-q2', 'ht-2025-e2-q2-s1', 'ht-water-saturated');
  assert.deepEqual(use.highlights, ['t330', 't335'].map(rowId => ({
    rowId, columnIds: ['temperature', 'cp-liquid', 'k-liquid', 'mu-liquid'],
  })));
  const lo = row('ht-water-saturated', 't330');
  const hi = row('ht-water-saturated', 't335');
  assert.deepEqual([lo['cp-liquid'], hi['cp-liquid'], lo['k-liquid'], hi['k-liquid'], lo['mu-liquid'], hi['mu-liquid']],
    ['4.184', '4.186', '650', '656', '489', '453']);
  const f = (333.15 - Number(lo.temperature)) / (Number(hi.temperature) - Number(lo.temperature));
  const lerp = (id: string) => Number(lo[id]) + f * (Number(hi[id]) - Number(lo[id]));
  close(f, 0.63);
  close(1000 * lerp('cp-liquid'), 4185.26);
  close(1e-3 * lerp('k-liquid'), 0.65378);
  close(1e-6 * lerp('mu-liquid'), 0.00046632);
  const step = problem('ht-2025-e2-q2').steps[0];
  assert.match(step.content, /4185\.26/);
  assert.match(step.content, /0\.65378/);
  assert.match(step.content, /0\.46632/);
  assert.match(problem('ht-2025-e2-q2').finalAnswer, /49\.9/);
  const waterBoiling = stepUse('ht-2025-e3-q1', 'ht-2025-e3-q1-s1', 'ht-water-saturated');
  assert.deepEqual(waterBoiling.highlights![0].columnIds, ['temperature', 'v-liquid', 'mu-liquid', 'k-liquid', 'cp-liquid', 'beta-liquid']);
  assert.ok(!waterBoiling.highlights![0].columnIds.includes('pr-liquid'), 'The solution computes Pr rather than reading 1.76.');
});

test('inverse-erf, annulus and radiation lookups preserve the correct columns and distinct interpretations', () => {
  const erf = stepUse('ht-2024-e4-q2', 'ht-2024-e4-q2-s4', 'ht-erf');
  assert.deepEqual(erf.highlights, ['eta-1-60', 'eta-1-70'].map(rowId => ({ rowId, columnIds: ['eta', 'erf'] })));
  assert.equal(row('ht-erf', 'eta-1-60').erf, '0.97635');
  assert.equal(row('ht-erf', 'eta-1-70').erf, '0.98379');
  const target = 1 - (0.00032 - 0.00012) / (0.011 - 0.00012);
  const eta = 1.6 + (target - 0.97635) / (0.98379 - 0.97635) * 0.1;
  close(eta, 1.670801705, 1e-8);
  assert.equal(byId.get('ht-erf')!.rows.some(r => r.values.eta === '1.667234'), false, 'A numerical inverse is not a source row.');
  const annulus = stepUse('ht-2025-e2-q2', 'ht-2025-e2-q2-s2', 'ht-annulus-nu');
  assert.deepEqual(annulus.highlights, [{ rowId: 'ratio-025', columnIds: ['ratio', 'nu-inner'] }]);
  assert.equal(row('ht-annulus-nu', 'ratio-025')['nu-inner'], '7.37');
  assert.equal(row('ht-annulus-nu', 'ratio-025')['nu-outer'], '4.23');
  const radiation = stepUse('ht-2025-e4-q1', 'ht-2025-e4-q1-s1', 'ht-blackbody-fraction');
  assert.match(radiation.caption!, /alternatif 4–7 µm/);
  assert.deepEqual(radiation.highlights!.map(h => h.rowId), ['lt-4000', 'lt-7000']);
  close(Number(row('ht-blackbody-fraction', 'lt-7000').fraction) - Number(row('ht-blackbody-fraction', 'lt-4000').fraction), 0.327232);
});

test('supplied data and solver results remain distinct from book data and never become neutral exam tables', () => {
  assert.equal(row('ht-engine-oil', 't330').pr, '1205');
  assert.equal(row('ht-oil-pipe-2024-data', 'pr').value, '1200');
  assert.equal(row('ht-metals-300k', 'copper-pure').conductivity, '401');
  assert.equal(row('ht-copper-2024-data', 'k').value, '392');
  assert.equal(row('ht-sphere-air-2024-data', 'pr').value, '0.71');
  assert.equal(row('ht-up2-sphere-air-data', 'pr').value, '0.720');
  assert.equal(byId.get('ht-brick-eigenvalues')!.provenance, 'model-data');
  assert.equal(byId.get('ht-ammonia-exam2024')!.examAvailable, undefined);
  assert.match(byId.get('ht-ammonia-exam2024')!.notes!.join(' '), /tidak memberi/);
  assert.equal(byId.get('ht-up4-diffusion-data')!.provenance, 'problem-data');
  assert.equal(byId.get('ht-erf')!.rows.some(r => r.values.eta === '0.81342'), false);
  for (const table of tables.filter(table => table.examAvailable)) assert.equal(table.provenance, 'source-excerpt');
  for (const table of tables.filter(table => table.provenance !== 'source-excerpt')) assert.notEqual(table.examAvailable, true);
  for (const original of historicalProblems) {
    if (original.kind === 'problem') assert.equal(problem(original.id).finalAnswer, original.finalAnswer, original.id);
  }
  for (const original of [...up12MockExams, ...up3MockExams, ...up4MockExams, up4ChoiceExam]) {
    const integrated = course.mockExams!.find(mock => mock.id === original.id)!;
    assert.equal(mockExamSignature(integrated), mockExamSignature(original), original.id);
  }
});

test('all table labels and lookup captions translate while precision, units, marks and mock identity stay fixed', () => {
  const result = resolveCourseLocale(course, 'en');
  assert.deepEqual(result.missingReferenceTableIds, []);
  assert.deepEqual(result.partiallyTranslatedReferenceTableIds, []);
  assert.deepEqual(result.missingItemIds, []);
  assert.deepEqual(result.missingMockExamIds, []);
  const english = result.course;
  for (const table of tables) {
    const translated = english.referenceTables!.find(t => t.id === table.id)!;
    assert.deepEqual(translated.rows.map(r => [r.id, r.values]), table.rows.map(r => [r.id, r.values]));
    assert.deepEqual(translated.columns.map(c => [c.id, c.unit]), table.columns.map(c => [c.id, c.unit]));
    assert.deepEqual(translated.sources.map(s => [s.url, s.pages]), table.sources.map(s => [s.url, s.pages]));
  }
  const collectUses = (value: unknown): ReferenceTableUse[] => {
    if (Array.isArray(value)) return value.flatMap(collectUses);
    if (!value || typeof value !== 'object') return [];
    const record = value as Record<string, unknown>;
    if (typeof record.tableId === 'string') return [record as unknown as ReferenceTableUse];
    return Object.values(record).flatMap(collectUses);
  };
  for (const key of ['modules', 'mockExams'] as const) {
    const sourceUses = collectUses(course[key]), translatedUses = collectUses(english[key]);
    assert.equal(sourceUses.length, translatedUses.length);
    sourceUses.forEach((source, index) => {
      assert.equal(translatedUses[index].tableId, source.tableId);
      assert.deepEqual(translatedUses[index].highlights, source.highlights);
      assert.notEqual(translatedUses[index].caption, source.caption);
    });
  }
});

const mathSpans = /\$\$([\s\S]*?)\$\$|(?<!\\)\$([^$\n]*?)(?<!\\)\$/g;
const decode = (value: string) => value.replace(/&(?:amp|lt|gt|quot|#x27|#39);/g, entity => ({
  '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#x27;': "'", '&#39;': "'",
})[entity]!);
const normalize = (value: string) => value.trim().replace(/\s+/g, ' ');

test('every authored table cell, unit and caption renders through the real Markdown math path in both languages', () => {
  function strings(value: unknown, path: string): Array<[string, string]> {
    if (typeof value === 'string') return [[path, value]];
    if (Array.isArray(value)) return value.flatMap((entry, index) => strings(entry, path + '.' + index));
    if (!value || typeof value !== 'object') return [];
    return Object.entries(value).flatMap(([key, entry]) =>
      ['id', 'url', 'tableId', 'highlights'].includes(key) ? [] : strings(entry, path + '.' + key));
  }
  function uses(value: unknown): unknown[] {
    if (Array.isArray(value)) return value.flatMap(uses);
    if (!value || typeof value !== 'object') return [];
    return Object.entries(value).flatMap(([key, entry]) => key === 'referenceTables' ? [entry] : uses(entry));
  }
  for (const locale of ['id', 'en'] as const) {
    const localized = resolveCourseLocale(course, locale).course;
    const snippets = [...strings(localized.referenceTables, locale + '.tables'),
      ...strings(uses(localized.modules), locale + '.uses'),
      ...strings(uses(localized.mockExams), locale + '.mockUses')];
    const annulus = localized.modules.flatMap(m => m.items).find(p => p.id === 'ht-2025-e2-q2') as ProblemItem;
    snippets.push([locale + '.interpolation', annulus.steps[0].content]);
    for (const [path, content] of snippets) {
      assert.doesNotMatch(content, /[\u0000-\u0008\u000b-\u001f\u007f]/u, path);
      const equations = [...content.matchAll(mathSpans)].map(m => normalize(m[1] ?? m[2]));
      const prose = content.replace(mathSpans, ' ');
      assert.doesNotMatch(prose, /\\[A-Za-z]/, path + ': command outside math');
      assert.doesNotMatch(prose, /(?<!\\)\$/, path + ': unclosed math');
      for (const equation of equations) {
        assert.doesNotThrow(() => katex.renderToString(equation, { strict: 'error', throwOnError: true }), path);
      }
      const html = renderToStaticMarkup(createElement(MathMarkdown, { content }));
      assert.doesNotMatch(html, /class="katex-error"/, path);
      const rendered = [...html.matchAll(/<annotation encoding="application\/x-tex">([\s\S]*?)<\/annotation>/g)]
        .map(m => normalize(decode(m[1])));
      let start = 0;
      for (const equation of equations) {
        const found = rendered.indexOf(equation, start);
        assert.ok(found >= 0, path + ': missing equation ' + equation);
        start = found + 1;
      }
    }
  }
});
