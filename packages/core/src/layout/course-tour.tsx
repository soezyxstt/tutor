import * as React from 'react';
import { ArrowLeft, ArrowRight, BookOpen, BotMessageSquare, ChartNoAxesCombined, CircleHelp, Compass, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Button, Textarea, TUTOR_EASE, cn } from '@tutor/ui';
import { useLanguage } from '../i18n/language-provider';
import { didSeeCourseTour, markCourseTourSeen, tourSpotlight } from './course-tour-state';
import type { RenderInteractivePlotInput } from '../ai/ui-sdk/tools';

const InteractivePlot = React.lazy(() => import('../ai/ui-sdk/interactive-plot'));

export function CourseTour({ enabled, anchorId, mainRef, onAsk, request }: {
  enabled: boolean;
  anchorId: string | null;
  mainRef: React.RefObject<HTMLElement | null>;
  onAsk: (anchorId: string, text: string) => void;
  request: number;
}) {
  const { t } = useLanguage();
  const reduced = useReducedMotion();
  const [step, setStep] = React.useState<number | null>(null);
  const [offer, setOffer] = React.useState(false);
  const [exampleReady, setExampleReady] = React.useState(false);
  const [draft, setDraft] = React.useState('');
  const [spot, setSpot] = React.useState<ReturnType<typeof tourSpotlight>>(null);
  const dialog = React.useRef<HTMLDialogElement>(null);
  const card = React.useRef<HTMLDivElement>(null);
  const restore = React.useRef<HTMLElement | null>(null);
  const afterClose = React.useRef<(() => void) | null>(null);
  const lastRequest = React.useRef(0);
  const titleId = React.useId();
  const descriptionId = React.useId();
  const fieldId = React.useId();

  const examplePrompt = t('Buat grafik interaktif y = A sin(x) dengan penggeser amplitudo A.', 'Plot y = A sin(x) and let me change amplitude A with a slider.');
  const graph = React.useMemo<RenderInteractivePlotInput>(() => ({
    title: t('Contoh: gelombang sinus', 'Example: sine wave'),
    xLabel: 'x', xDomain: [-6.28, 6.28],
    curves: [{ label: 'y = A sin(x)', expression: 'A*sin(x)', color: 'primary' }],
    sliders: [{ key: 'A', label: t('Amplitudo A', 'Amplitude A'), min: 0.5, max: 3, step: 0.1, defaultValue: 1.4 }],
  }), [t]);
  const stages = [
    { title: t('Temukan materi dan soal', 'Find lessons and problems'), icon: Compass, text: t('Buka navigasi untuk memilih Per Bab atau Per Ujian. Di tiap bab, baca materi, coba latihan, lalu buka pembahasan.', 'Open course navigation to browse by chapter or exam. In each chapter, read a lesson, try some practice, or open a worked problem.') },
    { title: t('Ikuti pembahasan', 'Work through a solution'), icon: BookOpen, text: t('Pada pembahasan, baca soal dan diagram, lalu ikuti analisis satu langkah demi satu langkah. Buka rujukan rumus jika ingin tahu asal persamaannya.', 'In a worked problem, start with the question and diagram, then follow the analysis one step at a time. Open formula references to see where an equation comes from.') },
    { title: t('Tanya AI di bagian yang sedang dibaca', 'Ask AI about the part you’re reading'), icon: BotMessageSquare, text: t('Pilih Tanya AI di materi atau pembahasan. Anda juga bisa menyorot kalimat atau rumus. Coba tulis pertanyaan di bawah; langkah ini belum mengirim apa pun.', 'Choose Ask AI in a lesson or worked problem. You can also highlight a sentence or equation. Try writing a question below; nothing is sent at this step.') },
    { title: t('Ubah pertanyaan jadi visual', 'Turn a question into a visual'), icon: ChartNoAxesCombined, text: t('Minta grafik, model 3D, atau simulasi. Sebutkan apa yang ingin diubah atau dibandingkan. Coba grafik contoh, lalu geser amplitudonya.', 'Ask for a plot, 3D model, or simulation. Say what you want to change or compare. Open the example plot and try its amplitude slider.') },
  ];

  function start() {
    restore.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setOffer(false);
    setDraft('');
    setExampleReady(false);
    setStep(0);
  }

  function finish(openComposer = false) {
    markCourseTourSeen(window);
    afterClose.current = openComposer && anchorId ? () => onAsk(anchorId, draft.trim() || examplePrompt) : null;
    setOffer(false);
    setStep(null);
  }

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
    if (step === null) return;
    const node = dialog.current;
    if (!node) return;
    if (!node.open) node.showModal();
    const frame = requestAnimationFrame(() => card.current?.focus({ preventScroll: true }));
    return () => cancelAnimationFrame(frame);
  }, [step === null]);

  React.useEffect(() => {
    if (step === null) return;
    const main = mainRef.current;
    const find = () => step === 0
      ? document.querySelector<HTMLElement>('[data-tour-navigation]:not([hidden])')
      : step === 1 ? main?.querySelector<HTMLElement>('article h1, h1')
      : step === 2 ? main?.querySelector<HTMLElement>('[data-tour-ai]') ?? main?.querySelector<HTMLElement>('h1')
      : null;
    let timer = 0;
    const refresh = () => {
      timer = 0;
      const node = find();
      setSpot(node ? tourSpotlight(node.getBoundingClientRect(), window.innerWidth, window.innerHeight) : null);
    };
    const queue = () => { if (!timer) timer = requestAnimationFrame(refresh); };
    const target = find();
    if (target) {
      const rect = target.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.43 || rect.bottom < 50) target.scrollIntoView({ block: 'center', behavior: reduced ? 'instant' : 'smooth' });
    }
    queue();
    window.addEventListener('scroll', queue, { capture: true, passive: true });
    window.addEventListener('resize', queue, { passive: true });
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(queue) : null;
    if (target) observer?.observe(target);
    return () => {
      window.removeEventListener('scroll', queue, true);
      window.removeEventListener('resize', queue);
      observer?.disconnect();
      if (timer) cancelAnimationFrame(timer);
    };
  }, [step, reduced, mainRef, anchorId]);

  const active = step === null ? null : stages[step];
  const Icon = active?.icon ?? Compass;
  const animation = { duration: reduced ? 0 : 0.22, ease: TUTOR_EASE };
  return <>
    <AnimatePresence>
      {enabled && offer && step === null && <motion.aside key="offer" aria-label={t('Panduan Tutor', 'Tutor guide')}
        data-agent-hidden initial={{ opacity: 0, y: reduced ? 0 : 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={animation}
        className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 mx-auto max-w-sm rounded-xl border border-border bg-background p-4 shadow-lg sm:right-5 sm:left-auto">
        <div className="flex items-start gap-3">
          <Compass aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
          <div className="min-w-0">
            <p className="text-sm font-semibold">{t('Baru di Tutor?', 'New to Tutor?')}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t('Kenali cara belajar, tanya AI, dan coba grafik interaktif.', 'Learn your way around, ask AI, and try an interactive plot.')}</p>
          </div>
        </div>
        <div className="mt-3 flex justify-end gap-2">
          <Button type="button" size="sm" variant="ghost" onClick={() => finish()}>{t('Lewati tur', 'Skip tour')}</Button>
          <Button type="button" size="sm" onClick={() => { markCourseTourSeen(window); start(); }}>{t('Mulai tur', 'Start tour')}</Button>
        </div>
      </motion.aside>}
    </AnimatePresence>
    <dialog ref={dialog} aria-labelledby={titleId} aria-describedby={descriptionId} data-agent-hidden
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden border-0 bg-transparent p-0 text-foreground backdrop:bg-transparent"
      onCancel={(event) => { if (event.target === event.currentTarget) { event.preventDefault(); finish(); } }}>
      <AnimatePresence onExitComplete={() => {
        if (step !== null || !dialog.current?.open) return;
        dialog.current.close();
        const next = afterClose.current;
        afterClose.current = null;
        if (next) next();
        else (restore.current?.isConnected ? restore.current : document.querySelector<HTMLElement>('[data-tour-relaunch]'))?.focus({ preventScroll: true });
      }}>
        {active && step !== null && <motion.div key="tour" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={animation}
          className="fixed inset-0">
          {spot ? <motion.div aria-hidden="true" data-course-tour-spotlight
            initial={false} animate={{ left: spot.x, top: spot.y, width: spot.width, height: spot.height }}
            transition={animation} className="pointer-events-none absolute rounded-xl border-2 border-sky-300 shadow-[0_0_0_200vmax_rgb(15_20_27_/_0.72)]" />
            : <div aria-hidden="true" className="absolute inset-0 bg-black/70" />}
          <motion.div ref={card} tabIndex={-1} initial={{ opacity: 0, y: reduced ? 0 : 16 }} animate={{ opacity: 1, y: 0 }} transition={animation}
            className={cn('absolute inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] mx-auto max-h-[86dvh] w-auto max-w-lg overflow-auto overscroll-contain rounded-2xl border border-border bg-background shadow-2xl outline-none sm:right-6 sm:bottom-6 sm:left-auto sm:w-[min(31rem,calc(100vw-3rem))]', step < 2 && 'max-h-[60dvh]')}>
            <div className="p-4 sm:p-5">
              <div className="mb-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-xs font-medium text-muted-foreground">
                  <span className="grid size-9 place-items-center rounded-lg border border-border bg-surface-subtle text-primary"><Icon aria-hidden="true" className="size-4" /></span>
                  <span>{t('Langkah', 'Step')} {step + 1}/{stages.length}</span>
                </div>
                <Button size="icon" variant="ghost" aria-label={t('Tutup tur', 'Close tour')} onClick={() => finish()}><X aria-hidden="true" className="size-4" /></Button>
              </div>
              <div aria-hidden="true" className="mb-4 grid grid-cols-4 gap-1">
                {stages.map((_, index) => <span key={index} className={cn('h-1 rounded-full transition-colors motion-reduce:transition-none', index <= step ? 'bg-primary' : 'bg-muted')} />)}
              </div>
              <motion.div key={step} initial={{ opacity: 0, y: reduced ? 0 : 5 }} animate={{ opacity: 1, y: 0 }} transition={animation} aria-live="polite">
                <h2 id={titleId} className="text-lg font-semibold tracking-tight sm:text-xl">{active.title}</h2>
                <p id={descriptionId} className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{active.text}</p>
              </motion.div>
              {step === 2 && <div className="mt-3 space-y-2 rounded-xl border border-border bg-surface-subtle p-3">
                <label htmlFor={fieldId} className="block text-xs font-semibold">{t('Latihan bertanya', 'Practice asking a question')}</label>
                <Textarea id={fieldId} rows={2} maxLength={1500} value={draft} onChange={e => setDraft(e.target.value)} className="bg-background" />
                <Button type="button" variant="secondary" size="sm" onClick={() => setDraft(examplePrompt)}>{t('Isi dengan contoh pertanyaan', 'Use a sample question')}</Button>
              </div>}
              {step === 3 && <div className="mt-3 space-y-2 rounded-xl border border-border bg-surface-subtle px-3 py-2">
                <p className="text-xs leading-relaxed text-muted-foreground"><CircleHelp aria-hidden="true" className="mr-1 inline size-3" />{t('Contoh lokal. Tidak ada permintaan ke AI.', 'Local example. No request is sent to AI.')}</p>
                {!exampleReady ? <Button type="button" size="sm" variant="secondary" onClick={() => setExampleReady(true)}>{t('Buat grafik contoh', 'Build example plot')}</Button>
                  : <React.Suspense fallback={<p role="status" className="text-sm">{t('Memuat grafik…', 'Loading plot…')}</p>}>
                    <div style={{ '--simulation-viewport-height': 'clamp(105px,19dvh,170px)' } as React.CSSProperties}><InteractivePlot data={graph} /></div>
                  </React.Suspense>}
              </div>}
            </div>
            <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-background px-4 py-3 sm:px-5">
              <Button type="button" size="sm" variant="ghost" onClick={() => step > 0 ? setStep(step - 1) : finish()}>
                {step > 0 && <ArrowLeft aria-hidden="true" className="size-3.5" />}{step > 0 ? t('Kembali', 'Back') : t('Lewati tur', 'Skip tour')}
              </Button>
              {step < stages.length - 1 ? <Button type="button" size="sm" onClick={() => setStep(step + 1)}>{t('Lanjut', 'Next')}<ArrowRight aria-hidden="true" className="size-3.5" /></Button>
                : <div className="flex flex-wrap gap-1.5">
                  <Button type="button" size="sm" variant={anchorId ? 'ghost' : 'default'} onClick={() => finish()}>{t('Selesai', 'Finish')}</Button>
                  {anchorId && <Button type="button" size="sm" onClick={() => finish(true)}>{t('Buka blok Tanya AI', 'Open Ask AI')}</Button>}
                </div>}
            </footer>
          </motion.div>
        </motion.div>}
      </AnimatePresence>
    </dialog>
  </>;
}
