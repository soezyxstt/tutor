import * as React from 'react';
import { Button, cn } from '@tutor/ui';
import type { MockExamQuestion } from '../types/course';
import { useLanguage } from '../i18n/language-provider';
import { MathMarkdown } from '../content/math-markdown';
import { FormulaReferences } from '../content/formula-references';
import { SimulationStage } from '../simulation/simulation-stage';
import { ReferenceTableUses } from '../content/reference-tables';

export function MockQuestionReview({ courseSlug, question, answer = '', study = false, onOpenSolution }: {
  courseSlug: string;
  question: MockExamQuestion;
  answer?: string;
  study?: boolean;
  onOpenSolution: (id: string) => void;
}) {
  const { t } = useLanguage();
  const [checked, setChecked] = React.useState<string[]>([]);
  return <section className="space-y-5 border-t border-border pt-5" aria-label={t('Pembahasan soal', 'Question explanation')}>
    <h3 className="text-base font-semibold">{question.kind === 'choice' ? t('Pembahasan', 'Explanation') : study ? t('Kriteria jawaban', 'Answer criteria') : t('Tinjau alur jawabanmu', 'Review your reasoning')}</h3>
    <ReferenceTableUses uses={question.referenceTables} />
    {question.kind === 'choice' ? <>
      {!study && !answer && <p className="text-sm text-muted-foreground">{t('Kamu belum menjawab soal ini.', 'You did not answer this question.')}</p>}
      <MathMarkdown content={question.explanation} />
      {question.solutionSimulation && <SimulationStage courseSlug={courseSlug} spec={question.solutionSimulation} />}
      {question.options.some((option) => option.feedback) && <section className="space-y-2" aria-label={t('Alasan tiap opsi', 'Reasoning for every option')}>
        <h4 className="text-sm font-semibold">{t('Mengapa tiap opsi benar atau salah?', 'Why is each option right or wrong?')}</h4>
        <ul className="divide-y divide-border">
          {question.options.map((option, index) => option.feedback && <li key={option.id} className="flex items-start gap-3 py-3">
            <span className={cn('mt-0.5 shrink-0 font-mono text-sm font-semibold', option.id === question.correctOptionId ? 'text-success' : 'text-muted-foreground')}>{String.fromCharCode(65 + index)}.</span>
            <div className="min-w-0 space-y-1">
              <p className={cn('text-sm font-medium', option.id === question.correctOptionId && 'text-success')}>{option.id === question.correctOptionId ? t('Benar', 'Correct') : t('Salah', 'Incorrect')}{!study && answer === option.id ? ` · ${t('Pilihanmu', 'Your choice')}` : ''}</p>
              <MathMarkdown content={option.feedback} className="text-sm leading-relaxed" />
            </div>
          </li>)}
        </ul>
      </section>}
    </> : <>
      <p className="text-sm leading-relaxed text-muted-foreground">{study ? t('Baca bagian yang perlu ada dalam jawaban, lalu buka langkah lengkap di bawah. Bobot menunjukkan porsi tiap bagian.', 'Read what the answer needs to cover, then open the full solution below. The weights show each part’s share.') : t('Centang kriteria yang sudah kamu penuhi. Bobot membantu melihat bagian yang penting, bukan nilai otomatis.', 'Check the criteria your work meets. The weights show each part’s importance; they are not an automatic grade.')}</p>
      <div className="divide-y divide-border">
        {question.rubric.map((criterion) => {
          const detail = <span className="min-w-0 space-y-1"><span className="block text-sm font-medium">{criterion.label} <span className="ml-1 font-normal text-muted-foreground">({criterion.weight}%)</span></span><MathMarkdown content={criterion.fullCredit} className="text-sm" />{criterion.commonPartialError && <MathMarkdown content={`${t('Periksa juga', 'Also check')}: ${criterion.commonPartialError}`} className="text-sm text-muted-foreground" />}</span>;
          return study ? <div key={criterion.id} className="py-3">{detail}</div> : <label key={criterion.id} className="flex cursor-pointer items-start gap-3 py-3">
            <input type="checkbox" checked={checked.includes(criterion.id)} onChange={() => setChecked((ids) => ids.includes(criterion.id) ? ids.filter((id) => id !== criterion.id) : [...ids, criterion.id])} className="mt-1 size-4 shrink-0 accent-primary" />
            {detail}
          </label>;
        })}
      </div>
    </>}
    {question.solutionId && <Button variant="outline" size="lg" onClick={() => onOpenSolution(question.solutionId!)}>{t('Buka pembahasan lengkap', 'Open worked solution')}</Button>}
    <FormulaReferences sources={question.sources} />
  </section>;
}
