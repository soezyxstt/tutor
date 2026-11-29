import { isDeepStrictEqual } from 'node:util';

const record = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const text = value => typeof value === 'string' && value.trim().length > 0;
const validId = value => typeof value === 'string' && /^[a-z0-9][a-z0-9_-]*$/i.test(value);
const httpsUrl = value => {
  try { const url = new URL(value); return url.protocol === 'https:' && !!url.hostname && !url.username && !url.password; }
  catch { return false; }
};

/** Check the compiled source course once, including every nested table use and text overlay. */
export function checkReferenceTables(course) {
  const errors = [];
  const fail = (path, message) => errors.push(`${path}: ${message}`);
  const tables = new Map();
  const definitions = course.referenceTables === undefined ? [] : course.referenceTables;
  if (!Array.isArray(definitions)) fail('referenceTables', 'Table definitions must be an array.');
  for (const [index, table] of (Array.isArray(definitions) ? definitions : []).entries()) {
    const path = `referenceTables.${record(table) && table.id || index}`;
    if (!record(table)) { fail(path, 'A table must be an object.'); continue; }
    if (!validId(table.id) || tables.has(table.id)) fail(path, 'Table ID must be valid and unique.');
    if (validId(table.id) && !tables.has(table.id)) tables.set(table.id, table);
    if (!text(table.title)) fail(path, 'A table title is required.');
    if (!['sheet', 'inline'].includes(table.presentation)) fail(path, 'Presentation must be sheet or inline.');
    if (!['source-excerpt', 'problem-data', 'model-data'].includes(table.provenance)) fail(path, 'A valid provenance is required.');
    if (table.examAvailable !== undefined && typeof table.examAvailable !== 'boolean') fail(path, 'examAvailable must be a boolean.');
    for (const key of ['description', 'rowLabel']) if (table[key] !== undefined && !text(table[key])) fail(path, `${key} must be nonempty text when present.`);
    if (table.notes !== undefined && (!Array.isArray(table.notes) || !table.notes.every(text))) fail(path, 'notes must contain nonempty text.');
    const columns = new Set();
    if (!Array.isArray(table.columns) || !table.columns.length) fail(path, 'At least one column is required.');
    for (const column of Array.isArray(table.columns) ? table.columns : []) {
      if (!record(column)) { fail(path, 'Each column must be an object.'); continue; }
      if (!validId(column.id) || columns.has(column.id)) fail(path, 'Column IDs must be valid and unique.');
      columns.add(column.id);
      if (!text(column.label)) fail(path, `${column.id}: a column label is required.`);
      if (column.unit !== undefined && !text(column.unit)) fail(path, `${column.id}: a unit must be nonempty text when present.`);
    }
    const rows = new Set();
    if (!Array.isArray(table.rows) || !table.rows.length) fail(path, 'At least one row is required.');
    for (const row of Array.isArray(table.rows) ? table.rows : []) {
      if (!record(row)) { fail(path, 'Each row must be an object.'); continue; }
      if (!validId(row.id) || rows.has(row.id)) fail(path, 'Row IDs must be valid and unique.');
      rows.add(row.id);
      if (row.label !== undefined && !text(row.label)) fail(path, `${row.id}: row label must be nonempty text when present.`);
      if (!record(row.values)) { fail(path, `${row.id}: values must be a column-keyed object.`); continue; }
      const actual = Object.keys(row.values);
      if (actual.length !== columns.size || actual.some(id => !columns.has(id)) || [...columns].some(id => !Object.hasOwn(row.values, id))) fail(path, `${row.id}: row dimensions must exactly match the table columns.`);
      if (!Object.values(row.values).every(text)) fail(path, `${row.id}: cell values must be nonempty strings preserving source precision.`);
    }
    if (!Array.isArray(table.sources) || !table.sources.length) fail(path, 'At least one source citation is required.');
    for (const source of Array.isArray(table.sources) ? table.sources : []) {
      if (!record(source) || !text(source.label) || !httpsUrl(source.url)) { fail(path, 'Sources need a label and valid HTTPS URL.'); continue; }
      if (source.pages !== undefined && (!Array.isArray(source.pages) || !source.pages.length || !source.pages.every(page => Number.isInteger(page) && page > 0) || new Set(source.pages).size !== source.pages.length)) fail(path, 'Source pages must be distinct positive integers.');
      if (source.note !== undefined && !text(source.note)) fail(path, 'Source note must be nonempty text when present.');
    }
  }

  const checkUses = (uses, path) => {
    if (!Array.isArray(uses)) { fail(path, 'Table uses must be an array.'); return; }
    for (const [index, use] of uses.entries()) {
      const location = `${path}[${index}]`;
      if (!record(use)) { fail(location, 'A table use must be an object.'); continue; }
      const table = tables.get(use.tableId);
      if (!table) { fail(location, `Unknown tableId ${String(use.tableId)}.`); continue; }
      if (use.caption !== undefined && !text(use.caption)) fail(location, 'Table-use caption must be nonempty text when present.');
      if (use.highlights === undefined) continue;
      if (!Array.isArray(use.highlights)) { fail(location, 'highlights must be an array.'); continue; }
      const rowIds = new Set((Array.isArray(table.rows) ? table.rows : []).filter(record).map(row => row.id));
      const columnIds = new Set((Array.isArray(table.columns) ? table.columns : []).filter(record).map(column => column.id));
      const seen = new Set();
      for (const highlight of use.highlights) {
        if (!record(highlight) || !rowIds.has(highlight.rowId)) { fail(location, 'Highlight rowId must identify an existing table row.'); continue; }
        if (!Array.isArray(highlight.columnIds) || !highlight.columnIds.length) { fail(location, 'Highlight columnIds must be a nonempty array.'); continue; }
        for (const columnId of highlight.columnIds) {
          if (!columnIds.has(columnId)) fail(location, `Unknown highlight columnId ${String(columnId)}.`);
          const cell = `${highlight.rowId}\u0000${columnId}`;
          if (seen.has(cell)) fail(location, 'A highlighted cell must not be repeated within one table use.');
          seen.add(cell);
        }
      }
    }
  };

  const visitUses = (value, path) => {
    if (Array.isArray(value)) { value.forEach((entry, index) => visitUses(entry, `${path}[${index}]`)); return; }
    if (!record(value)) return;
    for (const [key, entry] of Object.entries(value)) {
      if (key === 'referenceTables') checkUses(entry, `${path}.referenceTables`);
      else visitUses(entry, `${path}.${key}`);
    }
  };
  visitUses(course.modules, 'modules');
  visitUses(course.mockExams, 'mockExams');

  const immutable = (source, overlay, keys, path) => {
    if (!record(source)) { fail(path, 'Translation must refer to valid source data.'); return; }
    for (const key of keys) if (Object.hasOwn(overlay, key) && !isDeepStrictEqual(source[key], overlay[key])) fail(path, `Translation cannot change immutable ${key}.`);
  };
  const optionalText = (overlay, keys, path) => {
    for (const key of keys) if (overlay[key] !== undefined && !text(overlay[key])) fail(path, `Translated ${key} must be nonempty text.`);
  };
  const translatedRowsOrColumns = (source, overlay, key, path) => {
    if (overlay[key] === undefined) return;
    if (!Array.isArray(overlay[key])) { fail(path, `Translated ${key} must be an array.`); return; }
    const originals = new Map((Array.isArray(source[key]) ? source[key] : []).filter(record).map(entry => [entry.id, entry]));
    const seen = new Set();
    for (const entry of overlay[key]) {
      if (!record(entry) || !originals.has(entry.id) || seen.has(entry.id)) { fail(path, `Translated ${key} IDs must be known and unique.`); continue; }
      seen.add(entry.id);
      immutable(originals.get(entry.id), entry, key === 'rows' ? ['values'] : ['unit'], `${path}.${key}.${entry.id}`);
      optionalText(entry, ['label'], `${path}.${key}.${entry.id}`);
    }
  };
  const checkTableOverlay = (source, overlay, path) => {
    if (!record(overlay)) { fail(path, 'Table translation must be an object.'); return; }
    immutable(source, overlay, ['id', 'presentation', 'provenance', 'examAvailable'], path);
    optionalText(overlay, ['title', 'description', 'rowLabel'], path);
    translatedRowsOrColumns(source, overlay, 'rows', path);
    translatedRowsOrColumns(source, overlay, 'columns', path);
    if (overlay.notes !== undefined && (!Array.isArray(overlay.notes) || !overlay.notes.every(text) || overlay.notes.length > (source.notes?.length ?? 0))) fail(path, 'Translated notes must match existing source notes.');
    if (overlay.sources !== undefined) {
      if (!Array.isArray(overlay.sources)) { fail(path, 'Translated sources must be an array.'); return; }
      overlay.sources.forEach((entry, index) => {
        const citation = source.sources?.[index];
        if (!record(entry) || !citation) { fail(path, 'Translated source must match an existing citation.'); return; }
        immutable(citation, entry, ['url', 'pages'], `${path}.sources[${index}]`);
        optionalText(entry, ['label', 'note'], `${path}.sources[${index}]`);
      });
    }
  };
  const checkUseOverlays = (source, overlay, path) => {
    if (!Array.isArray(overlay) || !Array.isArray(source) || overlay.length > source.length) { fail(path, 'Translated table uses must match existing source uses.'); return; }
    overlay.forEach((entry, index) => {
      if (!record(entry)) { fail(path, 'Translated table use must be an object.'); return; }
      immutable(source[index], entry, ['tableId', 'highlights'], `${path}[${index}]`);
      optionalText(entry, ['caption'], `${path}[${index}]`);
    });
  };
  const visitUseOverlays = (source, overlay, path) => {
    if (Array.isArray(overlay)) {
      if (!Array.isArray(source)) return;
      overlay.forEach((entry, index) => {
        const original = record(entry) && entry.id !== undefined ? source.find(candidate => record(candidate) && candidate.id === entry.id) : source[index];
        visitUseOverlays(original, entry, `${path}[${record(entry) && entry.id || index}]`);
      });
      return;
    }
    if (!record(overlay)) return;
    for (const [key, entry] of Object.entries(overlay)) {
      if (key === 'referenceTables') checkUseOverlays(source?.[key], entry, `${path}.${key}`);
      else visitUseOverlays(source?.[key], entry, `${path}.${key}`);
    }
  };
  for (const [locale, overlay] of Object.entries(course.translations ?? {})) {
    if (!record(overlay)) continue;
    const path = `translations.${locale}`;
    if (overlay.referenceTables !== undefined) {
      if (!record(overlay.referenceTables)) fail(path, 'referenceTables translations must be keyed by source table ID.');
      else for (const [id, translation] of Object.entries(overlay.referenceTables)) {
        const source = tables.get(id);
        if (!source) fail(`${path}.referenceTables.${id}`, 'Unknown translated table ID.');
        else checkTableOverlay(source, translation, `${path}.referenceTables.${id}`);
      }
    }
    for (const [moduleId, moduleOverlay] of Object.entries(overlay.modules ?? {})) {
      if (!record(moduleOverlay)) { fail(`${path}.modules.${moduleId}`, 'Module translation must be an object.'); continue; }
      const sourceModule = Array.isArray(course.modules) ? course.modules.find(module => module.id === moduleId) : undefined;
      for (const [itemId, itemOverlay] of Object.entries(moduleOverlay.items ?? {})) {
        const sourceItem = sourceModule?.items?.find(item => item.id === itemId);
        visitUseOverlays(sourceItem, itemOverlay, `${path}.modules.${moduleId}.items.${itemId}`);
      }
    }
    for (const [examId, examOverlay] of Object.entries(overlay.mockExams ?? {})) visitUseOverlays(Array.isArray(course.mockExams) ? course.mockExams.find(exam => exam.id === examId) : undefined, examOverlay, `${path}.mockExams.${examId}`);
  }
  return errors;
}
