import * as React from 'react';
import { AnimatePresence, useReducedMotion } from 'motion/react';
import { Check, CheckCircle2, Circle, Clock3, Flag, List, RotateCcw } from 'lucide-react';
import { Button, CollapsibleMotion, Dialog, DialogContent, DialogDescription, DialogTitle, Progress, Textarea, cn } from '@tutor/ui';
import type { CourseConfig, MockExam } from '../types/course';
import { useLanguage } from '../i18n/language-provider';
import { MathMarkdown } from '../content/math-markdown';
import { FormulaReferences } from '../content/formula-references';
import type { MockMode } from '../navigation/app-route';
import { MockStudyView } from './mock-study-view';
import { MockQuestionReview } from './mock-question-review';
import { MockQuestionTransition } from './mock-question-transition';
import { discardUnsavedMockAttempt, readMockSession, saveMockSession } from './mock-session-storage';
import {
  finishMockAttempt, mockExamLabel, mockExamSignature, mockStorageKey, parseMockAttempt, remainingSeconds,
  scoreMockAttempt, setMockAnswer, startMockAttempt, type MockAttempt,
} from './mock-attempt';

function readAttempt(courseSlug: string, exam: MockExam) {
  return readMockSession(courseSlug, exam);
}

function clockText(seconds: number) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const rest = seconds % 60;
  return hours ? `${hours}:${String(minutes).padStart(2, '0')}:${String(rest).padStart(2, '0')}` : `${minutes}:${String(rest).padStart(2, '0')}`;
}

export function MockExamView({ course, examId, mode = null, questionId = null, onSelectExam, onModeChange, onQuestionChange, onOpenSolution, onSessionChange }: {
  course: CourseConfig;
  examId: string | null;
  onSelectExam: (id: string | null) => void;
  mode?: MockMode | null;
  questionId?: string | null;
  onModeChange?: (mode: MockMode) => void;
  onQuestionChange?: (id: string) => void;
  onOpenSolution: (id: string, attempt?: MockAttempt) => void;
  onSessionChange?: () => void;
}) {
  const { t } = useLanguage();
  const exams = course.mockExams ?? [];
  const selected = exams.find((exam) => exam.id === examId);
  if (selected && mode === 'study') return <MockStudyView key={`${course.slug}:${mockExamSignature(selected)}`} courseSlug={course.slug} exam={selected} questionId={questionId} onQuestionChange={onQuestionChange ?? (() => {})} onTakeExam={() => onModeChange?.('exam')} onBack={() => onSelectExam(null)} onOpenSolution={(id) => onOpenSolution(id)} />;
  if (selected) return <MockExamSession key={`${course.slug}:${mockExamSignature(selected)}`} courseSlug={course.slug} exam={selected} questionId={questionId} onQuestionChange={onQuestionChange} onStudy={onModeChange ? () => onModeChange('study') : undefined} onStart={() => onModeChange?.('exam')} onBack={() => onSelectExam(null)} onOpenSolution={onOpenSolution} onSessionChange={onSessionChange} />;
  const terms = [...new Set(exams.map((exam) => exam.term))];
  return <section className="space-y-8">
    <header className="space-y-3">
      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{t('Mock-up ujian', 'Mock exams')}</h1>
      <p className="max-w-[65ch] text-base leading-relaxed text-muted-foreground">{t('Latih alur kerja dan pembagian waktu dengan soal yang mengikuti cakupan serta bentuk ujian sebelumnya.', 'Practise your approach and pacing with questions based on the scope and format of past exams.')}</p>
      <p className="text-sm leading-relaxed text-muted-foreground">{t('Pilih mengerjakan ujian atau langsung membaca pembahasan. Jawaban ujian tersimpan di browser ini; waktunya terus berjalan saat halaman ditutup.', 'Choose a timed exam or read the solutions directly. Exam answers are saved in this browser; the timer keeps running when you leave.')}</p>
    </header>
    {terms.map((term) => <section key={term} className="space-y-1">
      <h2 className="border-b border-border pb-3 text-lg font-semibold">{mockExamLabel(exams.find((exam) => exam.term === term)!)}</h2>
      <div className="divide-y divide-border">
        {exams.filter((exam) => exam.term === term).map((exam) => <MockExamRow key={exam.id} exam={exam} courseSlug={course.slug} onSelect={() => onSelectExam(exam.id)} />)}
      </div>
    </section>)}
    {!exams.length && <p className="text-muted-foreground">{t('Belum ada mock-up pada mata kuliah ini.', 'No mock exams are available for this course yet.')}</p>}
  </section>;
}

function MockExamRow({ courseSlug, exam, onSelect }: { courseSlug: string; exam: MockExam; onSelect: () => void }) {
  const { t } = useLanguage();
  const { attempt } = readAttempt(courseSlug, exam);
  const choiceCount = exam.questions.filter((question) => question.kind === 'choice').length;
  const essayCount = exam.questions.length - choiceCount;
  return <article className="flex flex-col gap-3 py-5 sm:flex-row sm:items-start sm:justify-between sm:gap-5">
    <div className="min-w-0 space-y-2">
      <h3 className="text-base font-semibold">{exam.title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{exam.description}</p>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
        <span className="inline-flex items-center gap-1.5"><Clock3 className="size-3.5" aria-hidden="true" />{exam.durationMinutes} {t('menit', 'minutes')}</span>
        {!!choiceCount && <span>{choiceCount} {t('pilihan ganda', 'multiple choice')}</span>}
        {!!essayCount && <span>{essayCount} {t('esai', 'essays')}</span>}
        {attempt?.finishedAt !== undefined && <span className="inline-flex items-center gap-1.5 text-success"><CheckCircle2 className="size-3.5" aria-hidden="true" />{t('Selesai', 'Completed')}</span>}
        {attempt && attempt.finishedAt === undefined && <span className="text-primary">{t('Sedang dikerjakan', 'In progress')}</span>}
      </div>
    </div>
    <Button variant="outline" size="lg" className="self-start" aria-label={`${t('Buka', 'Open')} ${exam.title}`} onClick={onSelect}>{attempt ? attempt.finishedAt === undefined ? t('Lanjutkan', 'Resume') : t('Lihat hasil', 'Review') : t('Lihat paket', 'View exam')}</Button>
  </article>;
}

function MockExamSession({ courseSlug, exam, questionId, onQuestionChange, onStudy, onStart, onBack, onOpenSolution, onSessionChange }: {
  courseSlug: string; exam: MockExam; questionId: string | null; onQuestionChange?: (id: string) => void; onStudy?: () => void; onStart: () => void; onBack: () => void; onOpenSolution: (id: string, attempt?: MockAttempt) => void;
  onSessionChange?: () => void;
}) {
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();
  const [initial] = React.useState(() => readAttempt(courseSlug, exam));
  const [attempt, setAttempt] = React.useState(initial.attempt);
  const attemptRef = React.useRef(attempt);
  const [storageError, setStorageError] = React.useState(initial.storageError);
  const [now, setNow] = React.useState(Date.now);
  const [mapOpen, setMapOpen] = React.useState(false);
  const [formulaOpen, setFormulaOpen] = React.useState(false);
  const [finishOpen, setFinishOpen] = React.useState(false);
  const [restartOpen, setRestartOpen] = React.useState(false);
  const questionHeading = React.useRef<HTMLHeadingElement>(null);
  const focusNext = React.useRef(false);
  const storageKey = mockStorageKey(courseSlug, exam.id);
  const commit = React.useCallback((next: MockAttempt) => {
    attemptRef.current = next;
    setAttempt(next);
    setStorageError(!saveMockSession(storageKey, next));
    onSessionChange?.();
  }, [storageKey, onSessionChange]);

  React.useEffect(() => { if (initial.attempt?.finishedAt !== undefined) commit(initial.attempt); }, [initial, commit]);

  React.useEffect(() => {
    const tick = () => {
      const timestamp = Date.now();
      setNow(timestamp);
      const current = attemptRef.current;
      if (current && current.finishedAt === undefined && timestamp >= current.deadlineAt) commit(finishMockAttempt(current, timestamp));
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    window.addEventListener('focus', tick);
    document.addEventListener('visibilitychange', tick);
    return () => { window.clearInterval(timer); window.removeEventListener('focus', tick); document.removeEventListener('visibilitychange', tick); };
  }, [commit]);

  React.useEffect(() => {
    const sync = (event: StorageEvent) => {
      if (event.key !== storageKey && event.key !== null) return;
      if (event.newValue === null) {
        discardUnsavedMockAttempt(storageKey);
        attemptRef.current = null;
        setAttempt(null);
        onSessionChange?.();
        return;
      }
      const next = parseMockAttempt(event.newValue, exam);
      if (next && next.updatedAt >= (attemptRef.current?.updatedAt ?? 0)) {
        discardUnsavedMockAttempt(storageKey);
        attemptRef.current = next;
        setAttempt(next);
        onSessionChange?.();
      }
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [storageKey, exam, onSessionChange]);

  const completed = attempt?.finishedAt !== undefined;
  React.useEffect(() => { if (completed) setFinishOpen(false); }, [completed]);
  const score = attempt ? scoreMockAttempt(exam, attempt) : null;
  const currentIndex = Math.max(0, exam.questions.findIndex((question) => question.id === (questionId ?? attempt?.currentQuestionId)));
  const question = exam.questions[currentIndex];
  React.useEffect(() => {
    if (attempt && question && question.id !== questionId) onQuestionChange?.(question.id);
  }, [attempt, question, questionId, onQuestionChange]);
  const selectQuestion = (index: number) => {
    const current = attemptRef.current;
    const next = exam.questions[index];
    if (!current || !next) return;
    focusNext.current = true;
    commit({ ...current, currentQuestionId: next.id, updatedAt: Date.now() });
    onQuestionChange?.(next.id);
  };

  const focusQuestion = () => {
    if (!focusNext.current) return;
    questionHeading.current?.focus({ preventScroll: true });
    questionHeading.current?.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'start' });
    focusNext.current = false;
  };

  const start = () => { const next = startMockAttempt(exam); setNow(Date.now()); commit(next); onStart(); onQuestionChange?.(next.currentQuestionId); setRestartOpen(false); setMapOpen(false); };
  const answer = (value: string) => {
    const current = attemptRef.current;
    if (current && question) commit(setMockAnswer(current, question, value));
  };
  const toggleFlag = () => {
    const current = attemptRef.current;
    if (!current || current.finishedAt !== undefined || !question) return;
    if (Date.now() >= current.deadlineAt) { commit(finishMockAttempt(current)); return; }
    const flagged = current.flagged.includes(question.id) ? current.flagged.filter((id) => id !== question.id) : [...current.flagged, question.id];
    commit({ ...current, flagged, updatedAt: Date.now() });
  };
  const remaining = attempt ? remainingSeconds(attempt, now) : exam.durationMinutes * 60;
  const choiceCount = exam.questions.filter((entry) => entry.kind === 'choice').length;
  const essayCount = exam.questions.length - choiceCount;

  return <section className="space-y-6" data-agent-hidden data-mock-exam={exam.id} data-mock-mode="exam">
    <header className="space-y-3">
      <Button variant="link" onClick={onBack}>{t('Semua mock-up', 'All mock exams')}</Button>
      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{exam.title}</h1>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
        <span>{mockExamLabel(exam)}</span>
        <span className="inline-flex items-center gap-1.5"><Clock3 className="size-3.5" aria-hidden="true" />{exam.durationMinutes} {t('menit', 'minutes')}</span>
        {!!choiceCount && <span>{choiceCount} {t('pilihan ganda', 'multiple choice')}</span>}
        {!!essayCount && <span>{essayCount} {t('esai', 'essays')}</span>}
      </div>
    </header>
    {attempt && onStudy && <div className="space-y-2"><Button variant="outline" onClick={onStudy}>{t('Lihat pembahasan tanpa menjawab', 'Read solutions without answering')}</Button>{!completed && <p className="text-xs leading-relaxed text-muted-foreground">{t('Batas waktu ujian tetap berlaku saat kamu membaca pembahasan.', 'Your exam deadline stays in effect while you read the solutions.')}</p>}</div>}
    {storageError && <p role="alert" className="border-l-2 border-warning pl-3 text-sm leading-relaxed">{t('Browser tidak dapat menyimpan jawaban. Tetap buka halaman ini agar jawaban tidak hilang.', 'This browser cannot save your answers. Keep this page open to avoid losing your work.')}</p>}
    {exam.formulaSheet && <div className="space-y-3 border-y border-border py-3">
      <Button variant="ghost" aria-expanded={formulaOpen} aria-controls={`mock-formulas-${exam.id}`} onClick={() => setFormulaOpen(!formulaOpen)}>{t('Lembar rumus', 'Formula sheet')}</Button>
      <CollapsibleMotion open={formulaOpen}><div id={`mock-formulas-${exam.id}`} className="max-h-[60vh] overflow-y-auto overscroll-contain px-1 pb-3"><MathMarkdown content={exam.formulaSheet} /></div></CollapsibleMotion>
    </div>}
    {!attempt ? <div className="space-y-5">
      <MathMarkdown content={exam.description} />
      <section className="space-y-3 border-y border-border py-5">
        <h2 className="text-base font-semibold">{t('Sebelum mulai', 'Before you start')}</h2>
        <ul className="space-y-2 pl-5 list-disc text-sm leading-relaxed">
          {exam.instructions.map((instruction, index) => <li key={index}><MathMarkdown content={instruction} className="text-sm" /></li>)}
          <li>{t('Jawaban dan penanda tersimpan di browser ini. Waktu tetap berjalan saat kamu keluar atau memuat ulang halaman.', 'Answers and flags are saved in this browser. The timer keeps running if you leave or reload.')}</li>
          <li>{t('Saat ujian, pembahasan terbuka setelah kamu selesai. Kamu juga bisa memilih mode belajar untuk langsung membaca solusi. Esai memakai rubrik tanpa nilai otomatis.', 'In exam mode, solutions unlock when you finish. You can also choose study mode to read them directly. Essays use a self-review rubric without an automatic grade.')}</li>
        </ul>
      </section>
      <FormulaReferences sources={exam.sources} />
      <div className="flex flex-wrap gap-3"><Button size="lg" disabled={!exam.questions.length} onClick={start}>{t('Mulai ujian', 'Start exam')}</Button>{onStudy && <Button size="lg" variant="outline" disabled={!exam.questions.length} onClick={onStudy}>{t('Lihat pembahasan tanpa menjawab', 'Read solutions without answering')}</Button>}</div>
    </div> : <>
      {completed && score && <section className="space-y-4 border-y border-border py-5" aria-label={t('Hasil mock-up', 'Mock exam results')}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <h2 role="status" className="flex items-center gap-2 text-lg font-semibold"><CheckCircle2 className="size-5 text-success" aria-hidden="true" />{attempt.finishReason === 'expired' ? t('Waktu habis. Jawaban tersimpan.', 'Time is up. Your answers are saved.') : t('Ujian selesai', 'Exam completed')}</h2>
            <p className="text-sm text-muted-foreground">{score.answered}/{exam.questions.length} {t('soal terjawab', 'questions answered')} · {t('Waktu terpakai', 'Time used')} {clockText(Math.ceil((attempt.finishedAt! - attempt.startedAt) / 1000))}</p>
          </div>
          <Button variant="ghost" onClick={() => setRestartOpen(true)}><RotateCcw className="size-3.5" />{t('Ulangi ujian', 'Retake exam')}</Button>
        </div>
        {!!score.choiceCount && <p className="text-base"><strong className="text-2xl tabular-nums">{score.correct}/{score.choiceCount}</strong> {t('pilihan ganda benar', 'correct multiple-choice answers')}<span className="ml-2 text-sm text-muted-foreground">({score.earnedPoints}/{score.possiblePoints} {t('poin PG', 'MC points')})</span></p>}
        {!!score.essayCount && <p className="text-sm leading-relaxed text-muted-foreground">{t('Esai belum dinilai. Bandingkan jawabanmu dengan rubrik dan pembahasan di tiap soal.', 'Essays have not been graded. Compare your work with each question’s rubric and worked solution.')}</p>}
      </section>}
      <div className="sticky top-11 z-20 space-y-3 border-b border-border bg-background/95 py-3 backdrop-blur-sm sm:top-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button variant="ghost" aria-expanded={mapOpen} aria-controls={`mock-map-${exam.id}`} onClick={() => setMapOpen(!mapOpen)}><List className="size-4" />{t('Daftar soal', 'Question list')} ({score?.answered}/{exam.questions.length})</Button>
          {!completed && <div className="flex items-center gap-3">
            <span role="timer" aria-live="off" aria-label={t('Sisa waktu', 'Time remaining')} className={cn('inline-flex items-center gap-1.5 font-mono text-base font-semibold tabular-nums', remaining <= 300 && 'text-destructive')}><Clock3 className="size-4" aria-hidden="true" />{clockText(remaining)}</span>
            <Button onClick={() => setFinishOpen(true)}>{t('Selesaikan', 'Finish')}</Button>
          </div>}
        </div>
        {!completed && <Progress value={100 * (score?.answered ?? 0) / Math.max(1, exam.questions.length)} />}
        <CollapsibleMotion open={mapOpen}>
          <div id={`mock-map-${exam.id}`} className="space-y-3 pb-1 pt-1">
            <nav aria-label={t('Nomor soal mock-up', 'Mock exam question numbers')} className="flex flex-wrap gap-2">
              {exam.questions.map((entry, index) => {
                const filled = !!attempt.answers[entry.id]?.trim();
                const flagged = attempt.flagged.includes(entry.id);
                const correct = completed && entry.kind === 'choice' && attempt.answers[entry.id] === entry.correctOptionId;
                return <button type="button" key={entry.id} aria-current={index === currentIndex ? 'step' : undefined} aria-label={`${t('Soal', 'Question')} ${index + 1}, ${filled ? t('terjawab', 'answered') : t('belum dijawab', 'unanswered')}${flagged ? `, ${t('ditandai', 'flagged')}` : ''}${completed && entry.kind === 'choice' ? `, ${correct ? t('benar', 'correct') : t('belum tepat', 'incorrect')}` : ''}`} onClick={() => selectQuestion(index)} className={cn('relative flex size-10 cursor-pointer items-center justify-center rounded-md border text-sm tabular-nums outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring', index === currentIndex ? 'border-primary bg-primary text-primary-foreground' : filled ? 'border-foreground/40 bg-surface-subtle text-foreground' : 'border-border text-muted-foreground hover:border-foreground/50')}>
                  {index + 1}{flagged && <Flag className="absolute right-0.5 top-0.5 size-2.5" aria-hidden="true" />}
                </button>;
              })}
            </nav>
            <p className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground"><span className="inline-flex items-center gap-1.5"><Circle className="size-3" />{t('Kosong', 'Unanswered')}</span><span className="inline-flex items-center gap-1.5"><Check className="size-3" />{t('Terisi', 'Answered')}</span><span className="inline-flex items-center gap-1.5"><Flag className="size-3" />{t('Ditandai', 'Flagged')}</span></p>
          </div>
        </CollapsibleMotion>
      </div>
      {question && <AnimatePresence mode="wait" initial={false}>
        <MockQuestionTransition key={question.id} onReady={focusQuestion}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <h2 ref={questionHeading} tabIndex={-1} className="scroll-mt-40 text-lg font-semibold outline-none">{t('Soal', 'Question')} {currentIndex + 1} <span className="font-normal text-muted-foreground">/ {exam.questions.length}</span></h2>
              <p className="text-sm text-muted-foreground">{question.kind === 'choice' ? t('Pilihan ganda', 'Multiple choice') : t('Esai', 'Essay')} · {question.points} {t('poin', 'points')}{question.topic ? ` · ${question.topic}` : ''}</p>
            </div>
            {!completed && <Button variant="ghost" aria-pressed={attempt.flagged.includes(question.id)} onClick={toggleFlag}><Flag className={cn('size-4', attempt.flagged.includes(question.id) && 'fill-current text-primary')} />{t('Tandai soal', 'Flag question')}</Button>}
          </div>
          <MathMarkdown content={question.prompt} className="text-base" />
          {question.kind === 'choice' ? <fieldset disabled={completed} className="space-y-2">
            <legend className="sr-only">{t('Pilih satu jawaban', 'Choose one answer')}</legend>
            {question.options.map((option, index) => {
              const chosen = attempt.answers[question.id] === option.id;
              const isCorrect = completed && option.id === question.correctOptionId;
              const wrong = completed && chosen && !isCorrect;
              return <label key={option.id} className={cn('flex min-w-0 items-start gap-3 border-l-2 py-3 pl-3 pr-2 text-sm leading-relaxed transition-colors', completed ? 'cursor-default' : 'cursor-pointer hover:bg-surface-subtle', isCorrect ? 'border-success bg-success/5' : wrong ? 'border-destructive bg-destructive/5' : chosen ? 'border-primary bg-surface-subtle' : 'border-border')}>
                <input type="radio" name={`mock-answer-${exam.id}-${question.id}`} value={option.id} checked={chosen} onChange={() => answer(option.id)} className="mt-1 size-4 shrink-0 accent-primary" />
                <span className="mt-px shrink-0 font-mono text-muted-foreground">{String.fromCharCode(65 + index)}.</span>
                <span className="min-w-0 flex-1"><MathMarkdown content={option.label} className="text-base" />{isCorrect && <span className="mt-1 block text-xs font-medium text-success">{t('Jawaban benar', 'Correct answer')}</span>}{wrong && <span className="mt-1 block text-xs font-medium text-destructive">{t('Jawabanmu belum tepat', 'Your answer is incorrect')}</span>}</span>
              </label>;
            })}
            {!completed && !!attempt.answers[question.id] && <Button variant="link" className="mt-2" onClick={() => answer('')}>{t('Kosongkan pilihan', 'Clear answer')}</Button>}
          </fieldset> : <div className="space-y-2">
            <label htmlFor={`essay-${exam.id}-${question.id}`} className="text-sm font-medium">{t('Jawabanmu', 'Your answer')}</label>
            <Textarea id={`essay-${exam.id}-${question.id}`} readOnly={completed} value={attempt.answers[question.id] ?? ''} onChange={(event) => answer(event.target.value)} maxLength={50_000} rows={10} placeholder={t('Tulis model, asumsi, langkah hitung, dan simpulanmu. Kamu dapat memakai notasi LaTeX.', 'Write your model, assumptions, calculations and conclusion. You may use LaTeX notation.')} className="min-h-52 resize-y rounded-sm border border-border p-3 text-base focus-visible:ring-1 focus-visible:ring-ring" />
            {!completed && <p className="text-xs text-muted-foreground">{storageError ? t('Jawaban belum tersimpan.', 'Answers are not saved.') : t('Tersimpan di browser ini.', 'Saved in this browser.')}</p>}
          </div>}
          {completed && <MockQuestionReview key={question.id} courseSlug={courseSlug} question={question} answer={attempt.answers[question.id] ?? ''} onOpenSolution={(id) => onOpenSolution(id, attempt)} />}
          <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
            <Button variant="outline" disabled={currentIndex === 0} onClick={() => selectQuestion(currentIndex - 1)}>{t('Sebelumnya', 'Previous')}</Button>
            {currentIndex < exam.questions.length - 1 ? <Button onClick={() => selectQuestion(currentIndex + 1)}>{t('Berikutnya', 'Next')}</Button> : !completed ? <Button onClick={() => setFinishOpen(true)}>{t('Selesaikan ujian', 'Finish exam')}</Button> : <Button variant="outline" onClick={onBack}>{t('Semua mock-up', 'All mock exams')}</Button>}
          </div>
        </MockQuestionTransition>
      </AnimatePresence>}
    </>}
    <Dialog open={finishOpen} onOpenChange={setFinishOpen}>
      <DialogContent closeLabel={t('Tutup', 'Close')}>
        <DialogTitle>{t('Selesaikan ujian?', 'Finish this exam?')}</DialogTitle>
        <DialogDescription>{t('Setelah selesai, jawaban terkunci dan pembahasan terbuka.', 'Your answers will be locked and the solutions will become available.')}</DialogDescription>
        <div className="my-4 space-y-2 text-sm"><p>{score?.answered ?? 0}/{exam.questions.length} {t('soal terjawab', 'questions answered')}.</p>{(score?.answered ?? 0) < exam.questions.length && <p>{exam.questions.length - (score?.answered ?? 0)} {t('soal masih kosong.', 'questions are still unanswered.')}</p>}{!!attempt?.flagged.length && <p>{attempt.flagged.length} {t('soal kamu tandai untuk ditinjau.', 'questions are flagged for review.')}</p>}</div>
        <div className="flex justify-end gap-2"><Button variant="ghost" onClick={() => setFinishOpen(false)}>{t('Kembali mengerjakan', 'Keep working')}</Button><Button onClick={() => { if (attemptRef.current) commit(finishMockAttempt(attemptRef.current)); setFinishOpen(false); }}>{t('Kirim jawaban', 'Submit answers')}</Button></div>
      </DialogContent>
    </Dialog>
    <Dialog open={restartOpen} onOpenChange={setRestartOpen}>
      <DialogContent closeLabel={t('Tutup', 'Close')}>
        <DialogTitle>{t('Mulai percobaan baru?', 'Start a new attempt?')}</DialogTitle>
        <DialogDescription>{t('Percobaan baru akan mengganti jawaban dan hasil yang tersimpan untuk paket ini.', 'A new attempt will replace the saved answers and results for this exam.')}</DialogDescription>
        <div className="mt-5 flex justify-end gap-2"><Button variant="ghost" onClick={() => setRestartOpen(false)}>{t('Batal', 'Cancel')}</Button><Button onClick={start}>{t('Mulai ulang', 'Start again')}</Button></div>
      </DialogContent>
    </Dialog>
  </section>;
}
