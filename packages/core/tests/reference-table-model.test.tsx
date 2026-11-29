import assert from 'node:assert/strict';
import test from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import katex from 'katex';
import { LanguageProvider } from '../src/i18n/language-provider';
import { ReferenceTableGrid } from '../src/content/reference-tables';
import { eligibleReferenceTables, lessonReferenceTableUses, referenceTableCells } from '../src/content/reference-table-model';
import { fixtureTables, interpolationUse, referenceTableCourse } from './fixtures/reference-tables';

test('only explicitly permitted neutral tables are eligible during an exam', () => {
  const tables = [...fixtureTables, { ...fixtureTables[0], id: 'unspecified', examAvailable: undefined }];
  assert.deepEqual(eligibleReferenceTables(tables, true).map(table => table.id), ['fluid-properties', 'constants']);
  assert.equal(eligibleReferenceTables(tables, false), tables);
});

test('exact-cell lookup unions both brackets, deduplicates cells and ignores unknown or foreign selectors', () => {
  const table = fixtureTables[0];
  const cells = referenceTableCells(table, [interpolationUse, interpolationUse, { tableId: 'solution-data', highlights: [{ rowId: 't300', columnIds: ['temperature'] }] }, { tableId: table.id, highlights: [{ rowId: 'missing-row', columnIds: ['temperature'] }, { rowId: 't300', columnIds: ['missing-column'] }] }]);
  assert.deepEqual([...cells].sort(), ['t300\u0000conductivity', 't300\u0000viscosity', 't350\u0000conductivity', 't350\u0000viscosity']);
  assert(!cells.has('t300\u0000temperature'));
  assert.deepEqual([...referenceTableCells(table, [{ tableId: table.id }])], []);
});

test('lesson-wide navigation collects worked steps but does not expose unanswered practice lookups', () => {
  const lessons = referenceTableCourse().modules[0].items;
  assert.deepEqual(lessonReferenceTableUses(lessons[1]).map(use => use.tableId), ['constants', 'fluid-properties']);
  assert.deepEqual(lessonReferenceTableUses(lessons[2]).map(use => use.tableId), ['constants']);
  assert.deepEqual(lessonReferenceTableUses(null), []);
});

test('the shared semantic table renders exact highlighted cells, units and source precision as valid math', () => {
  const markup = renderToStaticMarkup(<LanguageProvider><ReferenceTableGrid table={fixtureTables[0]} uses={[interpolationUse]} /></LanguageProvider>);
  assert.match(markup, /<table/);
  assert.match(markup, /<caption[^>]*>Data sifat latihan<\/caption>/);
  assert.match(markup, /scope="col"/);
  assert.match(markup, /scope="row"/);
  assert.equal([...markup.matchAll(/data-reference-highlight="true"/g)].length, 4);
  assert.doesNotMatch(markup, /data-reference-column="temperature" data-reference-highlight/);
  assert.match(markup, /used in the solution/);
  assert.doesNotMatch(markup, /data-math-error|katex-error/);
  const formulas = [...markup.matchAll(/<annotation encoding="application\/x-tex">([^<]*)<\/annotation>/g)].map(match => match[1].replace(/&amp;/g, '&').replace(/&gt;/g, '>').replace(/&lt;/g, '<'));
  for (const formula of formulas) assert.doesNotThrow(() => katex.renderToString(formula, { throwOnError: true, strict: 'error' }), formula);
  for (const expected of [String.raw`\mathrm{W/(m\,K)}`, String.raw`\mathrm{m^2/s}`, '0.02630', String.raw`15.89\times10^{-6}`]) assert(formulas.includes(expected), expected);
});
