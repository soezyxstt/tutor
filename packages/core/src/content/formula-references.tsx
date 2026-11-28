import type { FormulaSource } from '../types/course';
import { useLanguage } from '../i18n/language-provider';
import { MathMarkdown } from './math-markdown';

export function FormulaReferences({ sources }: { sources?: FormulaSource[] }) {
  const { t } = useLanguage();
  if (!sources?.length) return null;
  return <aside aria-label={t('Rujukan rumus', 'Formula references')} className="text-xs leading-relaxed text-muted-foreground">
    <details>
      <summary className="w-fit cursor-pointer rounded-sm py-1 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
        {t('Rujukan rumus', 'Formula references')} <span className="tabular-nums">({sources.length})</span>
      </summary>
      <ol className="mt-1 space-y-2 border-l border-border/60 pl-3">
        {sources.map((source, index) => <li key={`${source.url}-${index}`} className="min-w-0">
          <span className="mr-1.5 tabular-nums">[{index + 1}]</span>
          <a href={source.url} target="_blank" rel="noreferrer" className="break-words underline decoration-border underline-offset-2 hover:text-primary hover:decoration-current">{source.label}</a>
          {!!source.pages?.length && <span>{` · ${t('hlm.', 'pp.')} ${source.pages.join(', ')}`}</span>}
          {source.note && <MathMarkdown content={source.note} className="mt-0.5 text-xs text-muted-foreground" />}
        </li>)}
      </ol>
    </details>
  </aside>;
}
