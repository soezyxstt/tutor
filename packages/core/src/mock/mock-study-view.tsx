import * as React from 'react';
import { AnimatePresence, useReducedMotion } from 'motion/react';
import { List } from 'lucide-react';
import { Button, CollapsibleMotion, cn } from '@tutor/ui';
import type { MockExam } from '../types/course';
import { useLanguage } from '../i18n/language-provider';
import { MathMarkdown } from '../content/math-markdown';
import { FormulaReferences } from '../content/formula-references';
import { mockExamLabel } from './mock-attempt';
import { readMockSession } from './mock-session-storage';
import { MockQuestionReview } from './mock-question-review';
import { MockQuestionTransition } from './mock-question-transition';

export function MockStudyView({ courseSlug, exam, questionId, onQuestionChange, onTakeExam, onBack, onOpenSolution }: {
  courseSlug: string;
  exam: MockExam;
  questionId: string | null;
  onQuestionChange: (id: string) => void;
  onTakeExam: () => void;
  onBack: () => void;
  onOpenSolution: (id: string) => void;
}) {
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();
  const [mapOpen, setMapOpen] = React.useState(false);
  const [formulaOpen, setFormulaOpen] = React.useState(false);
  const heading = React.useRef<HTMLHeadingElement>(null);
  const focusNext = React.useRef(false);
  const currentIndex = Math.max(0, exam.questions.findIndex((question) => question.id === questionId));
  const question = exam.questions[currentIndex];
  const { attempt: saved, storageError } = readMockSession(courseSlug, exam);
  const inProgress = saved && saved.finishedAt === undefined;

  React.useEffect(() => {
    if (question && question.id !== questionId) onQuestionChange(question.id);
  }, [question, questionId, onQuestionChange]);
  const selectQuestion = (index: number) => {
    const next = exam.questions[index];
    if (!next) return;
    focusNext.current = true;
    onQuestionChange(next.id);
  };
  const focusQuestion = () => {
    if (!focusNext.current) return;
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'start' });
    focusNext.current = false;
  };

  return <section className="space-y-6" data-agent-hidden data-mock-exam={exam.id} data-mock-mode="study">
    <header className="space-y-3">
      <Button variant="link" onClick={onBack}>{t('Semua mock-up', 'All mock exams')}</Button>
      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{exam.title}</h1>
      <p className="text-sm text-muted-foreground">{mockExamLabel(exam)} · {t('Mode belajar', 'Study mode')} · {exam.questions.length} {t('soal', 'questions')}</p>
      <p className="max-w-[65ch] text-sm leading-relaxed text-muted-foreground">{t('Baca soal dan pembahasannya tanpa mengisi jawaban. Mode ini tidak membuat percobaan atau nilai.', 'Read the questions and solutions without submitting answers. This mode creates no attempt or score.')}</p>
      {inProgress && <p className="border-l-2 border-warning pl-3 text-sm leading-relaxed">{t('Percobaan ujianmu masih berjalan. Batas waktunya tetap berlaku saat kamu membaca pembahasan.', 'Your exam attempt is still running. Its deadline stays in effect while you read the solutions.')}</p>}
      {saved && storageError && <p role="alert" className="border-l-2 border-warning pl-3 text-sm leading-relaxed">{t('Browser belum menyimpan jawaban ujianmu. Kamu bisa kembali mengerjakan, tetapi jangan muat ulang atau tutup halaman ini.', 'Your browser has not saved the exam answers. You can resume, but do not reload or close this page.')}</p>}
      <Button variant="outline" onClick={onTakeExam}>{inProgress ? t('Lanjutkan ujian', 'Resume exam') : saved ? t('Lihat hasil ujian', 'View exam results') : t('Kerjakan ujian', 'Take exam')}</Button>
    </header>
    {exam.formulaSheet && <div className="space-y-3 border-y border-border py-3">
      <Button variant="ghost" aria-expanded={formulaOpen} aria-controls={`study-formulas-${exam.id}`} onClick={() => setFormulaOpen(!formulaOpen)}>{t('Lembar rumus', 'Formula sheet')}</Button>
      <CollapsibleMotion open={formulaOpen}><div id={`study-formulas-${exam.id}`} className="max-h-[60vh] overflow-y-auto overscroll-contain px-1 pb-3"><MathMarkdown content={exam.formulaSheet} /></div></CollapsibleMotion>
    </div>}
    <div className="sticky top-11 z-20 space-y-3 border-b border-border bg-background/95 py-3 backdrop-blur-sm sm:top-12">
      <Button variant="ghost" aria-expanded={mapOpen} aria-controls={`study-map-${exam.id}`} onClick={() => setMapOpen(!mapOpen)}><List className="size-4" />{t('Daftar soal', 'Question list')} ({currentIndex + 1}/{exam.questions.length})</Button>
      <CollapsibleMotion open={mapOpen}>
        <nav id={`study-map-${exam.id}`} aria-label={t('Nomor soal mock-up', 'Mock exam question numbers')} className="flex flex-wrap gap-2 py-1">
          {exam.questions.map((entry, index) => <Button key={entry.id} variant={index === currentIndex ? 'default' : 'outline'} className="size-10 p-0 tabular-nums" aria-current={index === currentIndex ? 'step' : undefined} aria-label={`${t('Soal', 'Question')} ${index + 1}`} onClick={() => selectQuestion(index)}>{index + 1}</Button>)}
        </nav>
      </CollapsibleMotion>
    </div>
    {question && <AnimatePresence mode="wait" initial={false}>
      <MockQuestionTransition key={question.id} onReady={focusQuestion}>
        <div className="space-y-1">
          <h2 ref={heading} tabIndex={-1} className="scroll-mt-40 text-lg font-semibold outline-none">{t('Soal', 'Question')} {currentIndex + 1} <span className="font-normal text-muted-foreground">/ {exam.questions.length}</span></h2>
          <p className="text-sm text-muted-foreground">{question.kind === 'choice' ? t('Pilihan ganda', 'Multiple choice') : t('Esai', 'Essay')}{question.topic ? ` · ${question.topic}` : ''}</p>
        </div>
        <MathMarkdown content={question.prompt} className="text-base" />
        {question.kind === 'choice' && <ul className="space-y-2" aria-label={t('Opsi jawaban', 'Answer options')}>
          {question.options.map((option, index) => <li key={option.id} className={cn('flex min-w-0 items-start gap-3 border-l-2 py-3 pl-3 pr-2 text-sm', option.id === question.correctOptionId ? 'border-success bg-success/5' : 'border-border')}>
            <span className="mt-px shrink-0 font-mono text-muted-foreground">{String.fromCharCode(65 + index)}.</span>
            <div className="min-w-0"><MathMarkdown content={option.label} className="text-base" />{option.id === question.correctOptionId && <span className="mt-1 block text-xs font-medium text-success">{t('Jawaban benar', 'Correct answer')}</span>}</div>
          </li>)}
        </ul>}
        <MockQuestionReview key={question.id} courseSlug={courseSlug} question={question} study onOpenSolution={onOpenSolution} />
        <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
          <Button variant="outline" disabled={currentIndex === 0} onClick={() => selectQuestion(currentIndex - 1)}>{t('Sebelumnya', 'Previous')}</Button>
          {currentIndex < exam.questions.length - 1 ? <Button onClick={() => selectQuestion(currentIndex + 1)}>{t('Berikutnya', 'Next')}</Button> : <Button variant="outline" onClick={onBack}>{t('Semua mock-up', 'All mock exams')}</Button>}
        </div>
      </MockQuestionTransition>
    </AnimatePresence>}
    <FormulaReferences sources={exam.sources} />
  </section>;
}
