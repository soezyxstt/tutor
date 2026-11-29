# Property and constant tables

Courses that use properties or constants must show the relevant table and mark
the exact cells used. This applies to new content and updated solutions in any
subject, including thermodynamics, heat transfer, and fluid mechanics.

## Source and precision

Prefer the ebook, course material, or exam paper supplied for the course. Check
the actual table page, including its heading, units, scale factors, footnotes,
and stated reference state. Record the PDF page and printed page/table number
when both exist. A short excerpt must say which rows or columns it includes.

Use `provenance: 'source-excerpt'` only for transcribed source data. Values given
in an authored or historical problem use `problem-data`; supplementary solver,
correlation, or practice-model values use `model-data`. Cite the source or model
and its limits. Never relabel a rounded practice value as a verbatim book value.
If a source table disagrees with supplied problem data, preserve the problem's
data and explain the difference. Do not mix refrigerant reference states.

Keep source precision in string values. Display units and scale factors in
column headings. A value computed from other columns belongs in the analysis
or a separately labelled model table, rather than silently replacing a source
column. Verify table transcription and calculations independently.

## Course data

`CourseConfig.referenceTables` holds `ReferenceTable[]`. Each table has a stable
ID, title, columns, rows, provenance, presentation, and source list. Each row
stores its cells in `values`, keyed by stable column ID. An optional row label
provides a descriptive row heading; numerical lookup tables may instead use
their first column as the row heading.

`ReferenceTableUse` links a table to a material, practice, problem, solution
step, or mock question. `caption` states the lookup condition and purpose.
`highlights` lists exact `{ rowId, columnIds }` selections. Do not infer highlights
from prose, approximate numeric matches, or row positions.

```ts
referenceTables: [{
  tableId: 'water-saturated',
  caption: 'Interpolate at 332 K between the 330 K and 335 K rows.',
  highlights: [
    { rowId: 't330', columnIds: ['temperature', 'conductivity'] },
    { rowId: 't335', columnIds: ['temperature', 'conductivity'] },
  ],
}]
```

Put this reference on the step that reads the data. Explain the interpolation
in that step, including the interpolation fraction and units. A problem-level
reference also appears under GIVEN DATA for energy courses. Practice question
references appear with feedback; mock references appear only in review/study.

## Shared UI

Use `presentation: 'sheet'` for long or wide property tables. The shared navbar
button opens the table panel, with a bounded URL-driven selector, units, sources,
and highlighted cells. The table scrolls inside its own region and keeps column
headings visible. A jump button brings highlighted cells into view. Highlights
use a check mark and emphasis as well as color.

Use `presentation: 'inline'` for a small table of constants or supplied values
that fits comfortably within one screen. The shared animated disclosure starts
closed and appears where the solution uses it. Keep disclosures local; use the
`table` search parameter only for the sheet's current table.

Both paths use `@tutor/core` and `@tutor/ui`, render formulas with MathMarkdown,
work with the keyboard, restore focus on closing, and honor reduced motion.
Source links and provenance remain visible when the table is open.

## Exams, languages, and checks

Set `examAvailable: true` only for neutral lookup tables suitable during a mock
exam. Leave it absent for solution-specific supplied or calculated state data.
Unfinished exams expose only eligible tables and no solution highlights. Locked
solution routes follow the same rule, including hand-written table URLs. Study
mode and completed reviews expose the matching solution references.

Translate table titles, descriptions, column and row labels, captions, source
labels, and notes through `CourseTranslation.referenceTables` and normal lesson
overlays. Values, units, stable IDs, presentation, provenance, and highlight
selectors remain invariant. Catalog translation status includes table coverage.

Validation checks table dimensions, IDs, source URLs, exact highlight references,
and immutable translations. Browser checks must cover a large table, small
disclosure, interpolation rows, language change, Back/Forward/reload, keyboard
closing/focus, mobile scrolling, and the absence of exam solution highlights.

Course-specific source audits: [Heat Transfer](heat-transfer-reference-tables.md)
and [Engineering Thermodynamics](termo-reference-tables.md).
