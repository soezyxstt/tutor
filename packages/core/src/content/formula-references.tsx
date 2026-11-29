import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@tutor/ui';
import { ChevronRight } from 'lucide-react';
import type { FormulaSource } from '../types/course';
import { useLanguage } from '../i18n/language-provider';
import { MathMarkdown } from './math-markdown';

export function FormulaReferences({ sources }: { sources?: FormulaSource[] }) {
  const { t } = useLanguage();
  if (!sources?.length) return null;
  return <aside aria-label={t('Rujukan rumus', 'Formula references')} className="text-xs leading-relaxed text-muted-foreground">
    <Collapsible>
      <CollapsibleTrigger className="inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-sm py-1 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&[data-state=open]>svg]:rotate-90">
        <ChevronRight aria-hidden="true" className="size-3 motion-safe:transition-transform" />
        {t('Rujukan rumus', 'Formula references')} <span className="tabular-nums">({sources.length})</span>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <ol className="mt-1 space-y-2 border-l border-border/60 pl-3">
          {sources.map((source, index) => <li key={`${source.url}-${index}`} className="min-w-0">
            <span className="mr-1.5 tabular-nums">[{index + 1}]</span>
            <a href={source.url} target="_blank" rel="noreferrer" className="break-words underline decoration-border underline-offset-2 hover:text-primary hover:decoration-current">{source.label}</a>
            {!!source.pages?.length && <span>{` · ${t('hlm.', 'pp.')} ${source.pages.join(', ')}`}</span>}
            {source.sourceFormula?.trim() && <div className="mt-2 min-w-0 rounded-md border border-border bg-surface-subtle px-2.5 py-2 text-foreground">
              <p className="text-xs font-medium">{t('Rumus sebagaimana tertulis di sumber', 'Equation as printed in the source')}{source.sourceFormulaLabel && ` · ${source.sourceFormulaLabel}`}</p>
              <MathMarkdown content={`$$\n${source.sourceFormula.trim()}\n$$`} className="min-w-0 text-sm" />
            </div>}
            {source.note && <MathMarkdown content={source.note} className="mt-0.5 text-xs text-muted-foreground" />}
          </li>)}
        </ol>
      </CollapsibleContent>
    </Collapsible>
  </aside>;
}
