import assert from 'node:assert/strict';
import test from 'node:test';
import { resolveCourseLocale } from '../src/i18n/course-localization';
import { mockExamSignature } from '../src/mock/mock-attempt';
import { interpolationUse, referenceTableCourse } from './fixtures/reference-tables';

test('table translations change prose while preserving source precision, units, IDs and citations', () => {
  const source = referenceTableCourse();
  const original = JSON.stringify(source);
  const english = resolveCourseLocale(source, 'en').course;
  assert.equal(english.referenceTables?.[0].title, 'Practice property data');
  assert.equal(english.referenceTables?.[0].rows[0].label, 'Lower bracket');
  assert.equal(english.referenceTables?.[0].sources[0].label, 'Fixture property source');
  for (const [index, table] of source.referenceTables!.entries()) {
    const translated = english.referenceTables![index];
    assert.equal(translated.id, table.id);
    assert.equal(translated.presentation, table.presentation);
    assert.equal(translated.provenance, table.provenance);
    assert.equal(translated.examAvailable, table.examAvailable);
    assert.deepEqual(translated.columns.map(column => [column.id, column.unit]), table.columns.map(column => [column.id, column.unit]));
    assert.deepEqual(translated.rows.map(row => [row.id, row.values]), table.rows.map(row => [row.id, row.values]));
    assert.deepEqual(translated.sources.map(source => [source.url, source.pages]), table.sources.map(source => [source.url, source.pages]));
  }
  assert.equal(JSON.stringify(source), original, 'Localization must leave the source data untouched.');
  assert.equal(resolveCourseLocale(source, 'id').course, source);
});

test('a stale or malformed translation cannot reorder rows or rewrite table values and exact-cell selections', () => {
  const source = referenceTableCourse();
  const overlay = source.translations!.en!.referenceTables!['fluid-properties'] as Record<string, unknown>;
  overlay.presentation = 'inline';
  overlay.provenance = 'model-data';
  overlay.examAvailable = false;
  overlay.columns = [{ id: 'viscosity', label: 'Kinematic viscosity', unit: 'WRONG_UNIT' }, { id: 'temperature', label: 'Temperature' }, { id: 'conductivity', label: 'Conductivity' }, { id: 'foreign', label: 'Foreign column' }];
  overlay.rows = [{ id: 't350', label: 'Upper', values: { temperature: '999', viscosity: 'WRONG_VALUE' } }, { id: 't300', label: 'Lower', values: { conductivity: '0.1' } }, { id: 'foreign', values: { conductivity: '123' } }];
  const lessonOverlay = source.translations!.en!.modules!.m1.items!.lesson as Record<string, unknown>;
  lessonOverlay.referenceTables = [{ tableId: 'solution-data', caption: 'Translated lookup.', highlights: [{ rowId: 'solved', columnIds: ['answer'] }] }];
  const english = resolveCourseLocale(source, 'en').course;
  const translated = english.referenceTables![0];
  assert.deepEqual(translated.rows.map(row => row.id), ['t300', 't350']);
  assert.deepEqual(translated.columns.map(column => column.id), ['temperature', 'conductivity', 'viscosity']);
  assert.deepEqual(translated.rows.map(row => row.values), source.referenceTables![0].rows.map(row => row.values));
  assert.deepEqual(translated.columns.map(column => column.unit), source.referenceTables![0].columns.map(column => column.unit));
  assert.equal(translated.presentation, 'sheet');
  assert.equal(translated.provenance, 'problem-data');
  assert.equal(translated.examAvailable, true);
  const uses = english.modules[0].items[0].referenceTables!;
  assert.equal(uses[0].caption, 'Translated lookup.');
  assert.equal(uses[0].tableId, interpolationUse.tableId);
  assert.deepEqual(uses[0].highlights, interpolationUse.highlights);
});

test('translated problem steps, practice and mock questions retain exact lookup cells and mock attempt identity', () => {
  const source = referenceTableCourse();
  const english = resolveCourseLocale(source, 'en').course;
  const collect = (value: unknown): unknown[] => {
    if (!value || typeof value !== 'object') return [];
    if (Array.isArray(value)) return value.flatMap(collect);
    const record = value as Record<string, unknown>;
    if (typeof record.tableId === 'string') return [{ tableId: record.tableId, highlights: record.highlights }];
    return Object.values(record).flatMap(collect);
  };
  assert.deepEqual(collect(english.modules), collect(source.modules));
  assert.deepEqual(collect(english.mockExams), collect(source.mockExams));
  assert.deepEqual(english.mockExams!.map(mockExamSignature), source.mockExams!.map(mockExamSignature));
  const problem = english.modules[0].items[1];
  assert.equal(problem.kind, 'problem');
  if (problem.kind === 'problem') assert.equal(problem.steps[0].referenceTables?.[0].caption, 'Read the two rows.');
});
