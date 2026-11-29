import type { LessonItem, ReferenceTable, ReferenceTableUse } from '../types/course';

/** An exam route cannot expose solution-specific tables through a hand-written URL. */
export function eligibleReferenceTables(tables: ReferenceTable[], restricted: boolean): ReferenceTable[] {
  return restricted ? tables.filter((table) => table.examAvailable === true) : tables;
}

export function lessonReferenceTableUses(item: LessonItem | null | undefined): ReferenceTableUse[] {
  if (!item) return [];
  return [
    ...(item.referenceTables ?? []),
    ...(item.kind === 'problem' ? item.steps.flatMap((step) => step.referenceTables ?? []) : []),
  ];
}

/** Resolve an already opened reference in a new language without revealing unanswered checks. */
export function lessonReferenceTableLookupUses(item: LessonItem | null | undefined): ReferenceTableUse[] {
  const visible = lessonReferenceTableUses(item);
  if (item?.kind === 'practice') return [...visible,
    ...item.questions.flatMap((question) => question.referenceTables ?? []),
    ...(item.guidedTasks ?? []).flatMap((task) => task.question.referenceTables ?? []),
  ];
  if (item?.kind === 'material') return [...visible,
    ...(item.microUnits ?? []).flatMap((unit) => unit.decisionCheck?.referenceTables ?? []),
  ];
  return visible;
}

/** Unknown row/column IDs never widen a highlight to a whole row or table. */
export function referenceTableCells(table: ReferenceTable, uses: ReferenceTableUse[]): Set<string> {
  const rows = new Set(table.rows.map((row) => row.id));
  const columns = new Set(table.columns.map((column) => column.id));
  return new Set(uses.filter((use) => use.tableId === table.id).flatMap((use) =>
    (use.highlights ?? []).filter((highlight) => rows.has(highlight.rowId)).flatMap((highlight) =>
      highlight.columnIds.filter((id) => columns.has(id)).map((id) => `${highlight.rowId}\u0000${id}`)
    )
  ));
}
