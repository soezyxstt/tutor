import * as React from 'react';
import { ArrowDown, ArrowUpRight, Check, ChevronRight, Table2 } from 'lucide-react';
import {
  Button, Collapsible, CollapsibleContent, CollapsibleTrigger,
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
  Sheet, SheetContent, SheetDescription, SheetTitle, cn,
} from '@tutor/ui';
import type { ReferenceTable, ReferenceTableUse } from '../types/course';
import { useLanguage } from '../i18n/language-provider';
import { useUrlState } from '../navigation/url-state';
import { MathMarkdown } from './math-markdown';
import { eligibleReferenceTables, referenceTableCells } from './reference-table-model';

interface ReferenceTablesContextValue {
  tables: ReferenceTable[];
  restricted: boolean;
  openTable: (id?: string, use?: ReferenceTableUse) => void;
  open: boolean;
}

const ReferenceTablesContext = React.createContext<ReferenceTablesContextValue | null>(null);
const noUses: ReferenceTableUse[] = [];

/** One course-wide panel; the same bounded URL state drives navbar and inline links. */
export function ReferenceTablesProvider({ tables, uses = noUses, lookupUses = uses, restricted = false, scopeKey, children }: {
  tables: ReferenceTable[];
  uses?: ReferenceTableUse[];
  /** Caption lookup only; these entries never become default visible highlights. */
  lookupUses?: ReferenceTableUse[];
  restricted?: boolean;
  scopeKey: string;
  children: React.ReactNode;
}) {
  const { t } = useLanguage();
  const eligible = React.useMemo(() => eligibleReferenceTables(tables, restricted), [tables, restricted]);
  const ids = React.useMemo(() => ['', ...eligible.map((table) => table.id)], [eligible]);
  const [tableId, selectTable] = useUrlState('table', ids, '');
  const selected = eligible.find((table) => table.id === tableId);
  // Keep the last eligible table mounted while the shared sheet exits. A policy
  // change still drops an ineligible table immediately, including its highlights.
  const retainedId = React.useRef<string | null>(null);
  if (selected) retainedId.current = selected.id;
  const displayed = selected ?? eligible.find((table) => table.id === retainedId.current);
  const [requested, setRequested] = React.useState<{ scopeKey: string; index: number; tableId: string; highlights: ReferenceTableUse['highlights'] } | null>(null);
  const triggerRef = React.useRef<HTMLElement | null>(null);
  const requestedUse = requested && lookupUses[requested.index];
  const selectedUses = restricted ? noUses : requested?.scopeKey === scopeKey && requested.tableId === displayed?.id
    ? [requestedUse?.tableId === requested.tableId && JSON.stringify(requestedUse.highlights) === JSON.stringify(requested.highlights)
      ? requestedUse : { tableId: requested.tableId, highlights: requested.highlights }]
    : uses.filter((use) => use.tableId === displayed?.id);
  const captions = [...new Set(selectedUses.flatMap((use) => use.caption ? [use.caption] : []))];

  const openTable = React.useCallback((id?: string, use?: ReferenceTableUse) => {
    const related = eligible.find((table) => uses.some((entry) => entry.tableId === table.id));
    const next = id ?? related?.id ?? eligible.find((table) => table.presentation === 'sheet')?.id ?? eligible[0]?.id;
    if (!next || !eligible.some((table) => table.id === next)) return;
    triggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    // Keep a source position and immutable cell IDs, not a caption from the old
    // language. Localization preserves source array order and stable selectors.
    setRequested(use && !restricted ? { scopeKey, index: lookupUses.indexOf(use), tableId: use.tableId, highlights: use.highlights } : null);
    selectTable(next);
  }, [eligible, uses, lookupUses, restricted, scopeKey, selectTable]);

  return <ReferenceTablesContext.Provider value={{ tables: eligible, restricted, openTable, open: !!selected }}>
    {children}
    <Sheet open={!!selected} onOpenChange={(open) => { if (!open) selectTable(''); }}>
      <SheetContent
        className="w-full min-w-0 gap-0 sm:w-[min(92vw,64rem)]"
        closeLabel={t('Tutup tabel acuan', 'Close reference tables')}
        onCloseAutoFocus={(event) => {
          const trigger = triggerRef.current?.isConnected ? triggerRef.current : document.querySelector<HTMLElement>('[data-reference-tables-trigger]');
          if (trigger?.isConnected) { event.preventDefault(); trigger.focus({ preventScroll: true }); }
        }}
        data-reference-sheet
      >
        <div className="shrink-0 space-y-2 border-b border-border px-4 pt-5 pb-4 sm:px-6">
          <SheetTitle className="pr-8 text-lg">{t('Tabel acuan', 'Reference tables')}</SheetTitle>
          <SheetDescription className="pr-5 text-sm leading-relaxed">{restricted
            ? t('Tabel umum untuk mencari sifat dan konstanta. Sorotan pembahasan muncul setelah ujian selesai.', 'General property and constant lookups. Solution highlights appear after the exam.')
            : t('Lihat satuan, sumber, dan data yang dipakai dalam pembahasan.', 'Check the units, sources, and data used in the solution.')}</SheetDescription>
          <Select value={displayed?.id} onValueChange={(value) => { setRequested(null); selectTable(value); }}>
            <SelectTrigger aria-label={t('Pilih tabel', 'Choose a table')} className="h-auto min-h-10 w-full justify-between px-0 text-sm"><SelectValue /></SelectTrigger>
            <SelectContent className="max-w-[calc(100vw-2rem)]">
              {eligible.map((table) => <SelectItem key={table.id} value={table.id} className="whitespace-normal">{table.title}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5 sm:px-6" data-reference-sheet-body>
          {displayed && <div key={displayed.id} className="space-y-4">
            <h2 className="text-base font-semibold">{displayed.title}</h2>
            {displayed.description && <MathMarkdown content={displayed.description} className="text-sm" />}
            {captions.length > 0 && <div className="space-y-2 border-l-2 border-primary/50 pl-3">
              {captions.map((caption) => <MathMarkdown key={caption} content={caption} className="text-sm" />)}
            </div>}
            <ReferenceTableGrid table={displayed} uses={selectedUses} />
            <ReferenceTableSources table={displayed} />
          </div>}
        </div>
      </SheetContent>
    </Sheet>
  </ReferenceTablesContext.Provider>;
}

export function ReferenceTablesButton() {
  const context = React.useContext(ReferenceTablesContext);
  const { t } = useLanguage();
  if (!context?.tables.length) return null;
  return <Button variant="icon" size="icon" data-reference-tables-trigger
    aria-label={t('Buka tabel acuan', 'Open reference tables')}
    title={t('Tabel sifat dan konstanta', 'Property and constant tables')}
    aria-haspopup="dialog" aria-expanded={context.open}
    onClick={() => context.openTable()}>
    <Table2 className="size-4" />
  </Button>;
}

export function ReferenceTableUses({ uses }: { uses?: ReferenceTableUse[] }) {
  const context = React.useContext(ReferenceTablesContext);
  const { t } = useLanguage();
  if (!context || context.restricted || !uses?.length) return null;
  return <div className="space-y-3" data-reference-uses>
    {uses.map((use, index) => {
      const table = context.tables.find((entry) => entry.id === use.tableId);
      if (!table) return null;
      return table.presentation === 'inline' ? <Collapsible key={`${use.tableId}-${index}`} className="min-w-0 border-y border-border/70">
        <CollapsibleTrigger className="flex w-full cursor-pointer items-center gap-2 py-3 text-left text-sm font-medium outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring [&[data-state=open]>svg:first-child]:rotate-90">
          <ChevronRight className="size-3.5 shrink-0 motion-safe:transition-transform" aria-hidden="true" />
          <Table2 className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
          {table.title}
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="space-y-3 pb-4">
            {use.caption && <MathMarkdown content={use.caption} className="text-sm" />}
            {table.description && <MathMarkdown content={table.description} className="text-sm text-muted-foreground" />}
            <ReferenceTableGrid table={table} uses={[use]} />
            <ReferenceTableSources table={table} />
          </div>
        </CollapsibleContent>
      </Collapsible> : <div key={`${use.tableId}-${index}`} className="space-y-1.5 border-l-2 border-border pl-3">
        <Button variant="link" className="h-auto max-w-full justify-start whitespace-normal py-1 text-left" onClick={() => context.openTable(table.id, use)}>
          <Table2 className="size-3.5 shrink-0" aria-hidden="true" />
          <span>{t('Lihat tabel', 'View table')}: {table.title}</span>
          <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
        </Button>
        {use.caption && <MathMarkdown content={use.caption} className="text-sm text-muted-foreground" />}
      </div>;
    })}
  </div>;
}

export function ReferenceTableGrid({ table, uses = noUses }: { table: ReferenceTable; uses?: ReferenceTableUse[] }) {
  const { t } = useLanguage();
  const cells = referenceTableCells(table, uses);
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const rowLabels = table.rows.some((row) => row.label !== undefined);
  const usedKey = [...cells].sort().join('|');
  const scrollToUsed = React.useCallback((behavior: ScrollBehavior) => {
    const area = scrollRef.current;
    const cell = area?.querySelector<HTMLElement>('[data-reference-highlight="true"]');
    if (!area || !cell) return;
    const bounds = area.getBoundingClientRect();
    const target = cell.getBoundingClientRect();
    // A frozen row label stays onscreen even when the property columns are far
    // away. Use a data cell for horizontal navigation, beside the frozen label.
    const property = area.querySelector<HTMLElement>('td[data-reference-highlight="true"]');
    const propertyBounds = property?.getBoundingClientRect();
    const frozenWidth = property?.closest('tr')?.querySelector('th[scope="row"]')?.getBoundingClientRect().width ?? 0;
    const availableWidth = Math.max(0, area.clientWidth - frozenWidth);
    const position = {
      top: area.scrollTop + target.top - bounds.top - area.clientHeight / 2 + target.height / 2,
      left: propertyBounds
        ? area.scrollLeft + propertyBounds.left - bounds.left - frozenWidth - Math.max(0, (availableWidth - propertyBounds.width) / 2)
        : 0,
      behavior,
    };
    if (typeof area.scrollTo === 'function') area.scrollTo(position);
    else { area.scrollTop = position.top; area.scrollLeft = position.left; }
  }, []);
  React.useEffect(() => {
    if (!usedKey) return;
    const frame = window.requestAnimationFrame(() => scrollToUsed('instant'));
    return () => window.cancelAnimationFrame(frame);
  }, [table.id, usedKey, scrollToUsed]);
  const goToUsed = () => scrollToUsed(window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth');
  return <section className="min-w-0 space-y-2" aria-label={table.title} data-reference-table={table.id}>
    {cells.size > 0 && <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs">
      <span className="inline-flex items-center gap-1.5 text-primary"><Check className="size-3.5" aria-hidden="true" />{t('Data yang dipakai', 'Data used in the solution')}</span>
      <Button variant="link" size="sm" onClick={goToUsed}><ArrowDown className="size-3" aria-hidden="true" />{t('Ke sel yang disorot', 'Jump to highlighted cells')}</Button>
    </div>}
    <div ref={scrollRef} className="relative max-h-[55dvh] max-w-full overflow-auto overscroll-contain rounded-sm border-y border-border outline-none focus-visible:ring-2 focus-visible:ring-ring"
      role="region" aria-label={t(`Gulir tabel ${table.title}`, `Scroll ${table.title} table`)} tabIndex={0} data-reference-table-scroll>
      <table className="w-full border-separate border-spacing-0 text-sm tabular-nums">
        <caption className="sr-only">{table.title}</caption>
        <thead className="sticky top-0 z-10 bg-background">
          <tr>
            {rowLabels && <th scope="col" className="sticky left-0 z-20 border-b border-border bg-background px-3 py-2.5 text-left align-bottom font-medium">{table.rowLabel ?? t('Besaran / keadaan', 'Quantity / state')}</th>}
            {table.columns.map((column, index) => <th key={column.id} scope="col" data-reference-column={column.id} className={cn('border-b border-border px-3 py-2.5 text-left align-bottom font-medium', !rowLabels && index === 0 && 'sticky left-0 z-20 bg-background', [...cells].some((cell) => cell.endsWith(`\u0000${column.id}`)) && 'text-primary')}>
              <MathMarkdown content={column.label} className="whitespace-nowrap text-sm [&_p]:m-0" />
              {column.unit && <MathMarkdown content={column.unit} className="mt-1 whitespace-nowrap text-xs font-normal text-muted-foreground [&_p]:m-0" />}
            </th>)}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => <tr key={row.id} data-reference-row={row.id} className="group">
            {rowLabels && <th scope="row" className="sticky left-0 z-[1] max-w-[11rem] border-r border-b border-border/50 bg-background px-3 py-2.5 text-left align-top font-normal"><MathMarkdown content={row.label ?? '—'} className="min-w-[7rem] text-sm [&_p]:m-0" /></th>}
            {table.columns.map((column, index) => {
              const highlighted = cells.has(`${row.id}\u0000${column.id}`);
              const Tag = !rowLabels && index === 0 ? 'th' : 'td';
              return <Tag key={column.id} scope={Tag === 'th' ? 'row' : undefined} data-reference-column={column.id} data-reference-highlight={highlighted ? 'true' : undefined}
                className={cn('border-b border-border/50 px-3 py-2.5 text-left align-top font-normal', highlighted ? 'bg-primary/10 font-semibold text-foreground' : 'group-hover:bg-surface-subtle/50', Tag === 'th' && 'sticky left-0 z-[1] border-r bg-background', Tag === 'th' && highlighted && 'bg-surface-subtle text-primary')}>
                <div className="flex items-start gap-1.5 whitespace-nowrap">
                  {highlighted && <Check className="mt-0.5 size-3 shrink-0 text-primary" aria-hidden="true" />}
                  <MathMarkdown content={row.values[column.id] ?? '—'} className="text-sm [&_p]:m-0" />
                  {highlighted && <span className="sr-only">{t('dipakai dalam pembahasan', 'used in the solution')}</span>}
                </div>
              </Tag>;
            })}
          </tr>)}
        </tbody>
      </table>
    </div>
    <p className="text-xs leading-relaxed text-muted-foreground">{t('Geser di dalam tabel untuk melihat kolom atau baris lain.', 'Scroll within the table to see more columns or rows.')}</p>
  </section>;
}

function ReferenceTableSources({ table }: { table: ReferenceTable }) {
  const { t } = useLanguage();
  const origin = table.provenance === 'source-excerpt' ? t('Cuplikan tabel sumber', 'Source table excerpt')
    : table.provenance === 'problem-data' ? t('Data yang diberikan dalam soal', 'Data supplied in the problem')
    : t('Data model untuk pembahasan', 'Model data for the solution');
  return <footer className="space-y-2 text-xs leading-relaxed text-muted-foreground" data-reference-sources>
    <p className="font-medium text-foreground">{origin}</p>
    <ul className="space-y-2">
      {table.sources.map((source, index) => <li key={`${source.url}-${index}`}>
        <a href={source.url} target="_blank" rel="noreferrer" className="break-words underline decoration-border underline-offset-2 hover:text-primary">{source.label}</a>
        {!!source.pages?.length && <span> · {t('hlm.', 'pp.')} {source.pages.join(', ')}</span>}
        {source.note && <MathMarkdown content={source.note} className="mt-1 text-xs" />}
      </li>)}
    </ul>
    {table.notes?.map((note, index) => <MathMarkdown key={index} content={note} className="text-xs" />)}
  </footer>;
}
