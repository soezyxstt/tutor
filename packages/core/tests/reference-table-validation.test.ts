import assert from 'node:assert/strict';
import test from 'node:test';
import { checkReferenceTables } from '../../../scripts/validate-reference-tables.mjs';
import { referenceTableCourse } from './fixtures/reference-tables';

test('compiled reference tables and nested uses validate without a separate course bundle', () => {
  assert.deepEqual(checkReferenceTables(referenceTableCourse()), []);
  assert.deepEqual(checkReferenceTables({ modules: [] }), []);
});

test('table validation rejects malformed dimensions, duplicate IDs, missing units and unsafe source links', () => {
  const source = referenceTableCourse();
  const table = source.referenceTables![0];
  table.rows[0].values = { temperature: '$300$', extra: '0.1' };
  table.rows[1].id = table.rows[0].id;
  table.columns[1].id = table.columns[0].id;
  table.columns[2].unit = '';
  table.sources[0].url = 'javascript:alert(1)';
  source.referenceTables!.push(structuredClone(table));
  const errors = checkReferenceTables(source).join('\n');
  for (const expected of ['Table ID', 'Row IDs', 'Column IDs', 'row dimensions', 'unit must be nonempty', 'valid HTTPS URL']) assert(errors.includes(expected), expected);
});

test('table validation checks exact cells on lesson steps, nested practice questions and both mock types', () => {
  const source = referenceTableCourse();
  const problem = source.modules[0].items[1];
  const practice = source.modules[0].items[2];
  assert.equal(problem.kind, 'problem'); assert.equal(practice.kind, 'practice');
  if (problem.kind !== 'problem' || practice.kind !== 'practice') return;
  problem.steps[0].referenceTables = [{ tableId: 'missing-step-table' }];
  practice.questions[0].referenceTables = [{ tableId: 'fluid-properties', highlights: [{ rowId: 't999', columnIds: ['conductivity'] }] }];
  practice.guidedTasks = [{ id: 'guided', mode: 'spot-the-error', title: 'Check', prompt: 'Check', workSample: 'Sample', question: { ...practice.questions[0], referenceTables: [{ tableId: 'fluid-properties', highlights: [{ rowId: 't300', columnIds: ['missing-column'] }] }] } }];
  source.mockExams!.at(0)!.questions[0].referenceTables = [{ tableId: 'fluid-properties', highlights: [{ rowId: 't300', columnIds: [] }] }];
  source.mockExams!.at(0)!.questions[1].referenceTables = [{ tableId: 'fluid-properties', highlights: [{ rowId: 't300', columnIds: ['conductivity', 'conductivity'] }] }];
  const errors = checkReferenceTables(source).join('\n');
  for (const expected of ['steps[0].referenceTables', 'questions[0].referenceTables', 'guidedTasks[0].question.referenceTables', 'mockExams[0].questions[0]', 'mockExams[0].questions[1]', 'Unknown tableId', 'Highlight rowId', 'Unknown highlight columnId', 'nonempty array', 'must not be repeated']) assert(errors.includes(expected), expected);
});

test('translation validation rejects data/unit/citation changes and stale table, row and column IDs', () => {
  const source = referenceTableCourse();
  const translated = source.translations!.en!.referenceTables! as Record<string, any>;
  translated.unknown = { title: 'Unknown' };
  translated['fluid-properties'].rows = [{ id: 't300', values: { temperature: '999' } }, { id: 'bad-row', label: 'Wrong' }];
  translated['fluid-properties'].columns = [{ id: 'conductivity', unit: '$\\mathrm{kJ/kg}$' }, { id: 'bad-column', label: 'Wrong' }];
  translated['fluid-properties'].sources = [{ url: 'https://example.com/wrong', pages: [999] }];
  translated['fluid-properties'].presentation = 'inline';
  const problem = source.translations!.en!.modules!.m1.items!.problem as any;
  problem.steps[0].referenceTables[0] = { tableId: 'solution-data', highlights: [{ rowId: 'solved', columnIds: ['answer'] }] };
  const errors = checkReferenceTables(source).join('\n');
  for (const expected of ['Unknown translated table ID', 'immutable values', 'immutable unit', 'immutable url', 'immutable pages', 'immutable presentation', 'rows IDs', 'columns IDs', 'immutable tableId', 'immutable highlights']) assert(errors.includes(expected), expected);
});

test('missing and malformed tables, rows, values, sources or uses return diagnostics rather than throwing', () => {
  for (const malformed of [null, 12, 'bad', {}, []]) {
    const source = referenceTableCourse() as any;
    source.referenceTables = [malformed];
    assert.doesNotThrow(() => checkReferenceTables(source));
    assert(checkReferenceTables(source).length > 0);
  }
  const source = referenceTableCourse() as any;
  source.referenceTables[0].columns = null;
  source.referenceTables[0].rows = [{ id: 'bad', values: null }];
  source.referenceTables[0].sources = [{}];
  source.modules[0].items[0].referenceTables = null;
  assert.doesNotThrow(() => checkReferenceTables(source));
  assert(checkReferenceTables(source).some((error: string) => error.includes('Table uses must be an array')));
});
