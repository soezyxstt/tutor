import { cn } from '@tutor/ui';
import { ExternalLink } from 'lucide-react';
import { useLanguage } from '../i18n/language-provider';
import { InteractiveVisualFrame } from '../simulation/interactive-visual-frame';
import type { ExamQuestionImage, ProblemItem } from '../types/course';
import { MathMarkdown } from './math-markdown';

export function verifiedExamText(problem: ProblemItem) {
  const source = problem.sourceDetails;
  return source?.originalStatus === 'verified' && source.originalLanguage && source.original.trim() ? source.original : undefined;
}

function ExamImage({ image, facsimile, language }: {
  image: ExamQuestionImage;
  facsimile: boolean;
  language?: string;
}) {
  const { t } = useLanguage();
  const label = facsimile ? t('Cuplikan naskah ujian', 'Exam paper excerpt') : t('Gambar soal, digambar ulang', 'Exam figure, redrawn');
  return <InteractiveVisualFrame label={`${label}, ${t('halaman', 'page')} ${image.page}`}>
    {({ expanded, titleId, fullscreenButton }) => (
      <figure className={cn('min-w-0 overflow-hidden rounded-lg border border-border bg-surface-subtle', expanded && 'mx-auto max-w-6xl')}>
        <figcaption className="flex min-h-10 items-center justify-between gap-2 border-b border-border px-3 py-1 text-xs text-muted-foreground">
          <span id={titleId}>{label} · {t('halaman', 'page')} {image.page}</span>
          {fullscreenButton}
        </figcaption>
        <img src={image.src} alt={image.alt} lang={language} loading="lazy" decoding="async"
          className={cn('mx-auto block h-auto w-full max-w-4xl bg-white object-contain', !facsimile && !expanded && 'max-h-[30rem]')} />
      </figure>
    )}
  </InteractiveVisualFrame>;
}

export function ExamQuestion({ problem, figureAnchor }: { problem: ProblemItem; figureAnchor?: string }) {
  const { t } = useLanguage();
  const source = problem.sourceDetails;
  const original = verifiedExamText(problem);
  const scans = problem.examFacsimiles ?? [];
  const figures = problem.examFigures ?? [];
  const isExam = !!(problem.exam || source || scans.length || figures.length);
  const papers = source?.url ? [source, ...(source.additionalPapers ?? [])] : [];

  return <div className="min-w-0 space-y-3" data-question-copy={scans.length ? 'facsimile' : original ? 'verbatim' : isExam ? 'summary' : 'authored'}>
    {scans.length > 0
      ? <div id={figureAnchor} className="scroll-mt-28 space-y-3">{scans.map(scan => <ExamImage key={scan.src} image={scan} facsimile language={source?.originalLanguage} />)}</div>
      : original
        ? <div data-tour-question-prose lang={source?.originalLanguage} className="[overflow-wrap:anywhere] text-[15px] leading-relaxed">
          {source?.originalFormat === 'markdown' ? <MathMarkdown content={original} /> : <div className="whitespace-pre-wrap">{original}</div>}
        </div>
        : <>
          {isExam && <p className="text-xs font-medium text-muted-foreground">{t('Ringkasan soal. Redaksi lengkap belum diverifikasi.', 'Problem summary. The full wording has not been verified.')}</p>}
          <div data-tour-question-prose><MathMarkdown content={problem.statement} /></div>
        </>}
    {!scans.length && !!figures.length && <div id={figureAnchor} className="scroll-mt-28 space-y-3">{figures.map(figure => <ExamImage key={figure.src} image={figure} facsimile={false} language={source?.originalLanguage} />)}</div>}
    {source?.originalCopyNote && <p className="text-xs text-muted-foreground">
      {t(source.originalCopyNote.id, source.originalCopyNote.en)}
    </p>}
    {source?.figureAvailability && <p className="text-xs text-muted-foreground">
      {source.figureAvailability === 'missing'
        ? t('Gambar yang dirujuk tidak tersedia di salinan naskah ini.', 'This copy of the paper does not contain the referenced figure.')
        : t('Buka naskah untuk melihat gambar soal yang belum tampil di sini.', 'Open the paper to see the exam figure not shown here.')}
    </p>}
    {papers.map((paper, index) => <p key={`${paper.url}:${index}`} className="flex flex-wrap items-baseline gap-x-1.5 gap-y-1 text-xs text-muted-foreground">
      <a href={paper.url} target="_blank" rel="noreferrer"
        className="inline-flex min-w-0 items-center gap-1.5 text-primary underline underline-offset-4">
        <span className="[overflow-wrap:anywhere]">{index === 0 ? t('Buka naskah ujian', 'Open exam paper') : t(`Buka lanjutan ${index}`, `Open continuation ${index}`)}</span>
        <ExternalLink aria-hidden="true" className="size-3 shrink-0" />
      </a>
      <span className="[overflow-wrap:anywhere]">· {paper.file}{!!paper.pages.length && ` · ${t('halaman', 'pages')} ${paper.pages.join(', ')}`}</span>
    </p>)}
    {!!scans.length && !!original && <div lang={source?.originalLanguage} className="sr-only whitespace-pre-wrap">
      {source?.originalFormat === 'markdown' ? <MathMarkdown content={original} /> : original}
    </div>}
  </div>;
}
