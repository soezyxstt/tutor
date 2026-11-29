import * as React from 'react';
import { ArrowLeft, ArrowRight, BookOpen, BotMessageSquare, ChartNoAxesCombined, Compass, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Button, TUTOR_EASE, cn } from '@tutor/ui';
import { useLanguage } from '../i18n/language-provider';
import { didSeeCourseTour, markCourseTourSeen, tourSpotlight } from './course-tour-state';
import { SelectionAiPopover } from '../ai/selection-ai-popover';
import { useTutorStore } from '../store/tutor-store';

export function CourseTour({ enabled, mainRef, request, sampleId, activeItemId, primaryAnchorId, onOpenProblem, onGuidanceChange }: {
  enabled: boolean;
  mainRef: React.RefObject<HTMLElement | null>;
  request: number;
  sampleId: string | null;
  activeItemId: string | null;
  primaryAnchorId: string | null;
  onOpenProblem: (id: string) => void;
  onGuidanceChange: (isGuiding: boolean) => void;
}) {
  const { t } = useLanguage();
  const reduced = useReducedMotion();
  const [step, setStep] = React.useState<number | null>(null);
  const [offer, setOffer] = React.useState(false);
  const [questionId, setQuestionId] = React.useState<string | null>(null);
  const [anchor, setAnchor] = React.useState<string | null>(null);
  const [spot, setSpot] = React.useState<ReturnType<typeof tourSpotlight>>(null);
  const target = React.useRef<HTMLElement | null>(null);
  const dialog = React.useRef<HTMLDialogElement>(null);
  const restore = React.useRef<HTMLElement | null>(null);
  const lastRequest = React.useRef(0);
  const enteredQuestion = React.useRef(false);
  const modalTitle = React.useId();
  const liveTitle = React.useId();
  const modal = step !== null && step < 2;
  const live = step === 2 || step === 3;
  const openInlineAi = useTutorStore(s => s.openInlineAi);

  const stages = [
    { title: t('Temukan materi dan soal', 'Find lessons and problems'), icon: Compass, text: t('Buka navigasi untuk memilih Per Bab atau Per Ujian. Di tiap bab, baca materi, coba latihan, lalu buka pembahasan.', 'Open course navigation to browse by chapter or exam. In each chapter, read a lesson, try some practice, or open a worked problem.') },
    { title: t('Ikuti pembahasan', 'Work through a solution'), icon: BookOpen, text: t('Baca soal dan gambar, lalu ikuti analisis satu langkah demi satu langkah. Kita akan membuka soal di mata kuliah ini untuk mencoba Tanya AI.', 'Read the question and figure, then follow the analysis step by step. We’ll open a problem in this course to try Ask AI.') },
    { title: t('Sorot teks langsung di soal', 'Select text in the actual question'), icon: BotMessageSquare, text: t('Blok bagian yang ditandai di halaman soal. Di ponsel, tekan lama lalu geser penanda. Klik Tanya AI pada bilah yang muncul.', 'Select text in the highlighted part of the question on the page. On a phone, hold and adjust the handles. Choose Ask AI on the toolbar that appears.') },
    { title: t('Buat visualisasi dari kutipan', 'Create a visual from the quote'), icon: ChartNoAxesCombined, text: t('Di blok Tutor AI yang baru terbuka, klik Buat visualisasi. Tutor membuka simulasi atau grafik yang sudah diperiksa di blok yang sama. Jika belum tersedia, gunakan gambar atau pembahasan dari sumber.', 'In the Tutor AI block that just opened, choose Create a visual. Tutor opens a verified simulation or plot in that same block. If none is available, use the source figure or worked solution.') },
  ];

  function start() {
    restore.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    enteredQuestion.current = false;
    setOffer(false); setQuestionId(null); setAnchor(null); setStep(0);
  }

  const finish = React.useCallback((returnFocus = true) => {
    markCourseTourSeen(window);
    setOffer(false); setStep(null);
    if (!returnFocus) return;
    requestAnimationFrame(() => {
      const trigger = restore.current?.isConnected ? restore.current : document.querySelector<HTMLElement>('[data-tour-relaunch]');
      trigger?.focus({ preventScroll: true });
    });
  }, []);

  const guide = React.useMemo(() => ({
    onAsk: (anchorId: string, text: string) => {
      openInlineAi(anchorId, { quotedText: text });
      setAnchor(anchorId);
      setStep(3);
    },
  }), [openInlineAi]);

  React.useEffect(() => {
    if (!enabled || didSeeCourseTour(window)) return;
    const timer = window.setTimeout(() => setOffer(true), 950);
    return () => window.clearTimeout(timer);
  }, [enabled]);
  React.useEffect(() => {
    if (enabled && request > lastRequest.current) {
      lastRequest.current = request;
      markCourseTourSeen(window);
      start();
    }
  }, [request, enabled]);
  React.useEffect(() => {
    if (!enabled) { setOffer(false); setStep(null); }
  }, [enabled]);
  React.useEffect(() => {
    onGuidanceChange(live);
    return () => onGuidanceChange(false);
  }, [live, onGuidanceChange]);

  React.useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (modal && !node.open) node.showModal();
    else if (live && node.open) node.close();
  }, [modal, live]);

  React.useEffect(() => {
    if (!live || !questionId) { enteredQuestion.current = false; return; }
    if (activeItemId === questionId) enteredQuestion.current = true;
    else if (enteredQuestion.current) finish(false);
  }, [live, questionId, activeItemId, finish]);

  React.useEffect(() => {
    if (!live) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !document.querySelector('dialog[open]')) finish();
    };
    document.addEventListener('keydown', escape);
    return () => document.removeEventListener('keydown', escape);
  }, [live, finish]);

  React.useEffect(() => {
    if (step === null) return;
    const main = mainRef.current;
    let frame = 0;
    let activeTarget: HTMLElement | null = null;
    const locate = () => {
      if (step === 0) return document.querySelector<HTMLElement>('[data-tour-navigation]');
      if (step === 1) return main?.querySelector<HTMLElement>('article h1, h1') ?? null;
      if (activeItemId !== questionId) return null;
      if (step === 2) {
        const question = main?.querySelector<HTMLElement>('[data-tour-question-prose]')
          ?? main?.querySelector<HTMLElement>('[data-reading-section="question"] .tutor-prose');
        return question?.querySelector<HTMLElement>('.tutor-prose p, p, [lang]') ?? question ?? null;
      }
      return Array.from(main?.querySelectorAll<HTMLElement>('[data-inline-ai]') ?? [])
        .find(element => element.dataset.inlineAi === anchor)?.querySelector<HTMLElement>('[data-tour-visualize]') ?? null;
    };
    const refresh = () => {
      frame = 0;
      const found = locate();
      if (activeTarget !== found) {
        activeTarget?.removeAttribute('data-course-tour-target');
        activeTarget = found;
        target.current = step === 2 ? found : null;
        if (found) {
          if (live) found.setAttribute('data-course-tour-target', '');
          const rect = found.getBoundingClientRect();
          if (rect.top < 72 || rect.top > window.innerHeight * 0.44) {
            window.scrollBy({ top: rect.top - Math.min(150, window.innerHeight * 0.23), behavior: reduced ? 'instant' : 'smooth' });
          }
          if (step === 3) found.focus({ preventScroll: true });
        }
      }
      setSpot(found ? tourSpotlight(found.getBoundingClientRect(), innerWidth, innerHeight) : null);
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(refresh); };
    const observer = main && typeof MutationObserver !== 'undefined' ? new MutationObserver(queue) : null;
    if (main) observer?.observe(main, { childList: true, subtree: true });
    queue();
    window.addEventListener('scroll', queue, { capture: true, passive: true });
    window.addEventListener('resize', queue, { passive: true });
    return () => {
      activeTarget?.removeAttribute('data-course-tour-target');
      target.current = null;
      observer?.disconnect();
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue, true);
      window.removeEventListener('resize', queue);
    };
  }, [step, mainRef, activeItemId, anchor, live, questionId, reduced]);

  React.useEffect(() => {
    if (step !== 3 || !anchor) return;
    const onVisual = (event: MouseEvent) => {
      const node = event.target instanceof Element ? event.target.closest('[data-tour-visualize]') : null;
      const owner = node?.closest<HTMLElement>('[data-inline-ai]');
      if (node && !node.hasAttribute('disabled') && owner?.dataset.inlineAi === anchor) finish(false);
    };
    document.addEventListener('click', onVisual, true);
    return () => document.removeEventListener('click', onVisual, true);
  }, [step, anchor, finish]);

  function next() {
    if (step === 0) { setStep(1); return; }
    if (!sampleId) { finish(); return; }
    setQuestionId(sampleId);
    if (activeItemId !== sampleId) onOpenProblem(sampleId);
    setStep(2);
  }

  function selectActualSentence() {
    const element = target.current;
    if (!element) return;
    const range = document.createRange();
    range.selectNodeContents(element);
    const selection = window.getSelection();
    selection?.removeAllRanges();
    selection?.addRange(range);
    let frames = 24;
    const focusAsk = () => {
      if (!target.current) return;
      const ask = document.querySelector<HTMLElement>('[data-guide-selection] button');
      if (ask) ask.focus({ preventScroll: true });
      else if (--frames > 0) requestAnimationFrame(focusAsk);
    };
    requestAnimationFrame(focusAsk);
  }

  const active = step === null ? null : stages[step];
  const Icon = active?.icon ?? Compass;
  const animation = { duration: reduced ? 0 : 0.22, ease: TUTOR_EASE };
  const panel = (inLesson: boolean) => active && step !== null ? <motion.div key={inLesson ? 'live' : 'intro'}
    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={animation}
    className={cn('fixed inset-0', inLesson && 'pointer-events-none z-40')} data-agent-hidden>
    {spot ? <div aria-hidden="true" data-course-tour-spotlight
      style={{ left: spot.x, top: spot.y, width: spot.width, height: spot.height }}
      className="pointer-events-none absolute rounded-xl border-2 border-sky-300 shadow-[0_0_0_200vmax_rgb(15_20_27_/_0.58)]" />
      : <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0', inLesson ? 'bg-black/25' : 'bg-black/65')} />}
    <motion.aside role={inLesson ? 'region' : undefined} aria-labelledby={inLesson ? liveTitle : undefined}
      initial={{ opacity: 0, y: reduced ? 0 : 16 }} animate={{ opacity: 1, y: 0 }} transition={animation}
      className={cn('absolute inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] mx-auto max-h-[54dvh] w-auto max-w-sm overflow-auto overscroll-contain rounded-2xl border border-border bg-background shadow-2xl sm:right-6 sm:bottom-6 sm:left-auto sm:w-96', inLesson && 'pointer-events-auto')}>
      <div className="p-3.5 sm:p-5">
        <div className="mb-2 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
            <span className="grid size-8 place-items-center rounded-lg border border-border bg-surface-subtle text-primary"><Icon aria-hidden="true" className="size-4" /></span>
            <span>{t('Langkah', 'Step')} {step + 1}/{stages.length}</span>
          </div>
          <Button size="icon" variant="ghost" aria-label={t('Tutup tur', 'Close tour')} onClick={() => finish()}><X aria-hidden="true" className="size-4" /></Button>
        </div>
        <div aria-hidden="true" className="mb-3 grid grid-cols-4 gap-1">
          {stages.map((_, index) => <span key={index} className={cn('h-1 rounded-full transition-colors motion-reduce:transition-none', index <= step ? 'bg-primary' : 'bg-muted')} />)}
        </div>
        <motion.div key={step} initial={{ opacity: 0, y: reduced ? 0 : 5 }} animate={{ opacity: 1, y: 0 }} transition={animation} aria-live="polite">
          <h2 id={inLesson ? liveTitle : modalTitle} className="text-base font-semibold tracking-tight sm:text-lg">{active.title}</h2>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">{active.text}</p>
        </motion.div>
      </div>
      <footer className="flex flex-wrap items-center justify-between gap-1.5 border-t border-border bg-background px-3.5 py-2 sm:px-4">
        <Button type="button" size="sm" variant="ghost" onClick={() => step > 0 ? setStep(step - 1) : finish()}>
          {step > 0 && <ArrowLeft aria-hidden="true" className="size-3.5" />}{step > 0 ? t('Kembali', 'Back') : t('Lewati tur', 'Skip tour')}
        </Button>
        {step < 2 && <Button type="button" size="sm" onClick={next}>{t('Lanjut', 'Next')}<ArrowRight aria-hidden="true" className="size-3.5" /></Button>}
        {step === 2 && <Button type="button" size="sm" variant="secondary" onClick={selectActualSentence}>{t('Pilih teks yang ditandai', 'Select highlighted text')}</Button>}
        {step === 3 && <Button type="button" size="sm" variant="ghost" onClick={() => finish()}>{t('Lewati visualisasi', 'Skip visualization')}</Button>}
      </footer>
    </motion.aside>
  </motion.div> : null;

  return <>
    <AnimatePresence>
      {enabled && offer && step === null && <motion.aside key="offer" aria-label={t('Panduan Tutor', 'Tutor guide')}
        data-agent-hidden initial={{ opacity: 0, y: reduced ? 0 : 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={animation}
        className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 mx-auto max-w-sm rounded-xl border border-border bg-background p-4 shadow-lg sm:right-5 sm:left-auto">
        <div className="flex items-start gap-3">
          <Compass aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
          <div className="min-w-0">
            <p className="text-sm font-semibold">{t('Baru di Tutor?', 'New to Tutor?')}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t('Kenali cara belajar, tanya AI, dan buat visualisasi dari soal.', 'Find your way around, ask AI, and create a visual from a question.')}</p>
          </div>
        </div>
        <div className="mt-3 flex justify-end gap-2">
          <Button type="button" size="sm" variant="ghost" onClick={() => finish()}>{t('Lewati tur', 'Skip tour')}</Button>
          <Button type="button" size="sm" onClick={() => { markCourseTourSeen(window); start(); }}>{t('Mulai tur', 'Start tour')}</Button>
        </div>
      </motion.aside>}
    </AnimatePresence>
    <dialog ref={dialog} aria-labelledby={modalTitle} data-agent-hidden
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden border-0 bg-transparent p-0 text-foreground backdrop:bg-transparent"
      onCancel={event => { event.preventDefault(); finish(); }}>
      <AnimatePresence onExitComplete={() => {
        if (!modal && dialog.current?.open) {
          dialog.current.close();
          if (!live) (restore.current?.isConnected ? restore.current : document.querySelector<HTMLElement>('[data-tour-relaunch]'))?.focus({ preventScroll: true });
        }
      }}>
        {modal && panel(false)}
      </AnimatePresence>
    </dialog>
    <AnimatePresence>{live && panel(true)}</AnimatePresence>
    {step === 2 && activeItemId === questionId && primaryAnchorId && <SelectionAiPopover containerRef={target} fallbackAnchorId={primaryAnchorId} guide={guide} />}
  </>;
}
