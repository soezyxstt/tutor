import type { FormulaSource } from '../types/course';
import { useLanguage } from '../i18n/language-provider';
import { MathMarkdown } from './math-markdown';

export function FormulaReferences({ sources }: { sources?: FormulaSource[] }) {
  const { t } = useLanguage();
  if (!sources?.length) return null;
  return <aside aria-label={t('Rujukan rumus', 'Formula references')} className="space-y-1.5 border-t border-border/60 pt-2 text-xs leading-relaxed text-muted-foreground">
    <p className="font-medium">{t('Rujukan rumus', 'Formula references')}</p>
    <ol className="space-y-1.5">
      {sources.map((source, index) => <li key={`${source.url}-${index}`} className="min-w-0">
        <span className="mr-1.5 tabular-nums">[{index + 1}]</span>
        <a href={source.url} target="_blank" rel="noreferrer" className="break-words text-primary underline underline-offset-2">{source.label}</a>
        {!!source.pages?.length && <span>{` · ${t('hlm.', 'pp.')} ${source.pages.join(', ')}`}</span>}
        {source.note && <MathMarkdown content={source.note} className="mt-0.5 text-xs text-muted-foreground" />}
      </li>)}
    </ol>
  </aside>;
}
